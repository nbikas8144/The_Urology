
"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { FormEvent } from "react";
import { clinicDate } from "@/lib/appointment";
import { doctor } from "@/lib/doctor";
import { Icon } from "./icon";

const fields = [
  {
    name: "name",
    title: "Full name",
    type: "text",
    autoComplete: "name",
    maxLength: 100,
    placeholder: "Your full name",
  },
  {
    name: "phone",
    title: "Phone number",
    type: "tel",
    autoComplete: "tel",
    maxLength: 25,
    placeholder: "+91",
  },
  {
    name: "email",
    title: "Email address",
    type: "email",
    autoComplete: "email",
    maxLength: 254,
    placeholder: "you@example.com",
  },
  {
    name: "date",
    title: "Preferred date",
    type: "date",
    autoComplete: "off",
  },
] as const;

export function AppointmentForm({
  id,
}: {
  online: boolean;
  id: string;
  permalink: string;
}) {
  const date = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (date.current) {
      date.current.min = clinicDate();
    }
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    if (formData.get("office")) return;

    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const preferredDate = String(formData.get("date") || "");
    const note = String(formData.get("note") || "").trim();

    const formattedDate = preferredDate
      .split("-")
      .reverse()
      .join("/");

    const message = `Hello Doctor,

I would like to book an appointment with ${doctor.name}.

*APPOINTMENT DETAILS*

*Full Name:* ${name}
*Phone Number:* ${phone}
*Email Address:* ${email || "Not provided"}
*Preferred Date:* ${formattedDate}
*Scheduling Note:* ${note || "Not provided"}

Please confirm my appointment date and time.

Thank you.`;

    const consent = window.confirm(
      "Continue to WhatsApp with your entered contact and scheduling details? Please do not include medical information. Your appointment is not confirmed until the clinic responds."
    );

    if (!consent) return;

    const bookingUrl =
      `https://wa.me/${doctor.whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.location.assign(bookingUrl);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="appointment-form"
      aria-describedby={`${id}-privacy`}
    >
      <div className="form-grid">
        {fields.map((field) => (
          <div className="form-field" key={field.name}>
            <label htmlFor={`${id}-${field.name}`}>
              {field.title}
            </label>

            <input
              {...field}
              title={undefined}
              id={`${id}-${field.name}`}
              ref={field.name === "date" ? date : undefined}
              required={field.name !== "email"}
            />
          </div>
        ))}
      </div>

      <div className="form-field">
        <label htmlFor={`${id}-note`}>
          Scheduling note <span>(optional)</span>
        </label>

        <textarea
          id={`${id}-note`}
          name="note"
          rows={3}
          maxLength={300}
          placeholder="For example, mornings are easier."
        />
      </div>

      <div className="form-trap" aria-hidden="true">
        <label htmlFor={`${id}-office`}>
          Leave empty
        </label>

        <input
          id={`${id}-office`}
          name="office"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <p className="form-note" id={`${id}-privacy`}>
        Your entered contact and scheduling details will
        be transferred to WhatsApp after your confirmation.
        Do not include medical or sensitive health details.{" "}
        <Link href="/privacy/">
          Appointment form privacy
        </Link>
      </p>

      <button className="button" type="submit">
        <Icon name="calendar" size={18} />
        Book Appointment
      </button>
    </form>
  );
}
