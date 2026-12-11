export type AppointmentField = "name" | "phone" | "email" | "date" | "note";
export type AppointmentValues = Record<AppointmentField, string>;
export type AppointmentState = {
  status: "idle" | "invalid" | "error" | "sent" | "draft";
  message: string;
  fields?: Partial<Record<AppointmentField, string>>;
  values?: AppointmentValues;
  mailto?: string;
};

const dateFormat = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" });
export const clinicDate = (date = new Date()) => dateFormat.format(date);

export function readAppointment(form: FormData): AppointmentValues {
  const field = (key: AppointmentField, limit: number) => {
    const value = form.get(key);
    return typeof value === "string" ? value.trim().slice(0, limit + 1) : "";
  };
  return { name: field("name", 100), phone: field("phone", 25), email: field("email", 254), date: field("date", 10), note: field("note", 300) };
}

export function validateAppointment(values: AppointmentValues, now = new Date()) {
  const errors: Partial<Record<AppointmentField, string>> = {};
  const { name, phone, email, date, note } = values;
  const invalidLine = /[\r\n\u0000]/;
  if (name.length < 2 || name.length > 100 || !/\p{L}/u.test(name) || invalidLine.test(name)) errors.name = "Enter your full name.";
  const digits = phone.replace(/\D/g, "");
  if (phone.length > 25 || !/^\+?[\d\s().-]+$/.test(phone) || invalidLine.test(phone) || digits.length < 10 || digits.length > 15) errors.phone = "Enter a phone number with 10 to 15 digits.";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || invalidLine.test(email)) errors.email = "Enter a valid email address.";
  const parsed = new Date(date + "T12:00:00Z");
  const latest = new Date(now);
  latest.setUTCDate(latest.getUTCDate() + 365);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== date || date < clinicDate(now) || date > clinicDate(latest)) {
    errors.date = "Choose a preferred date between today and one year from now.";
  }
  if (note.length > 300) errors.note = "Keep the scheduling note to 300 characters or fewer.";
  return errors;
}
