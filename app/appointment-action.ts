"use server";

import { createHash } from "node:crypto";
import { readAppointment, validateAppointment, type AppointmentState } from "@/lib/appointment";
import { business, emailDeliveryEnabled } from "@/lib/site";

export async function requestAppointment(_previous: AppointmentState, form: FormData): Promise<AppointmentState> {
  const values = readAppointment(form);
  const fields = validateAppointment(values);
  if (Object.keys(fields).length || form.get("office")) {
    return { status: "invalid", message: "Review the details below and try again.", fields, values };
  }

  const subject = "Urology consultation request";
  const body = [
    "I would like to request a urology consultation.",
    "",
    `Name: ${values.name}`,
    `Phone: ${values.phone}`,
    `Email: ${values.email}`,
    `Preferred date: ${values.date}`,
    values.note ? `Scheduling note: ${values.note}` : "",
  ].filter((line, i) => line || i === 1).join("\r\n");

  if (!emailDeliveryEnabled()) {
    return {
      status: "draft",
      message: "Your email draft is ready. Open your email app to review and send it to the clinic.",
      values,
      mailto: `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": "appointment-" + createHash("sha256").update(body).digest("hex"),
      },
      body: JSON.stringify({ from: process.env.APPOINTMENT_FROM, to: [process.env.APPOINTMENT_TO], reply_to: values.email, subject, text: body }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (response.ok) {
      const receipt = await response.json();
      if (typeof receipt.id === "string" && receipt.id.length > 0) {
        return { status: "sent", message: "Your request was sent. The clinic will contact you to confirm a date and time." };
      }
    }
  } catch {
    // Keep appointment details and provider responses out of logs.
  }
  return { status: "error", message: "We couldn’t send your request. Try again or call the clinic.", values };
}
