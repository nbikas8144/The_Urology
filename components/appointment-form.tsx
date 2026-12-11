"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { requestAppointment } from "@/app/appointment-action";
import { clinicDate, type AppointmentField, type AppointmentState } from "@/lib/appointment";
import { Icon } from "./icon";

const initial: AppointmentState = { status: "idle", message: "" };
const fields = [
  { name: "name", title: "Full name", type: "text", autoComplete: "name", maxLength: 100, placeholder: "Your full name" },
  { name: "phone", title: "Phone number", type: "tel", autoComplete: "tel", maxLength: 25, placeholder: "+91" },
  { name: "email", title: "Email address", type: "email", autoComplete: "email", maxLength: 254, placeholder: "you@example.com" },
  { name: "date", title: "Preferred date", type: "date", autoComplete: "off" },
] as const;

export function AppointmentForm({ online, id, permalink }: { online: boolean; id: string; permalink: string }) {
  const [state, action, pending] = useActionState(requestAppointment, initial, permalink);
  const status = useRef<HTMLDivElement>(null);
  const date = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (date.current) date.current.min = clinicDate();
  }, []);
  useEffect(() => {
    if (state.status !== "idle") status.current?.focus();
  }, [state]);

  const errorId = (name: AppointmentField) => `${id}-${name}-error`;
  return <form action={action} className="appointment-form" aria-describedby={`${id}-privacy`} aria-busy={pending}>
    {state.message && <div className={`notice notice-${state.status}`} role={state.status === "invalid" || state.status === "error" ? "alert" : "status"} tabIndex={-1} ref={status}>
      <p>{state.message}</p>
      {state.mailto && <a className="button" href={state.mailto}><Icon name="mail" size={17} />Open email draft</a>}
    </div>}
    <div className="form-grid">
      {fields.map(field => <div className="form-field" key={field.name}>
        <label htmlFor={`${id}-${field.name}`}>{field.title}</label>
        <input {...field} title={undefined} id={`${id}-${field.name}`} ref={field.name === "date" ? date : undefined} required
          defaultValue={state.values?.[field.name]} aria-invalid={state.fields?.[field.name] ? true : undefined}
          aria-describedby={state.fields?.[field.name] ? errorId(field.name) : undefined} />
        {state.fields?.[field.name] && <small id={errorId(field.name)} className="field-error">{state.fields[field.name]}</small>}
      </div>)}
    </div>
    <div className="form-field">
      <label htmlFor={`${id}-note`}>Scheduling note <span>(optional)</span></label>
      <textarea id={`${id}-note`} name="note" rows={3} maxLength={300} defaultValue={state.values?.note}
        placeholder="For example, mornings are easier."
        aria-invalid={state.fields?.note ? true : undefined} aria-describedby={state.fields?.note ? errorId("note") : undefined} />
      {state.fields?.note && <small id={errorId("note")} className="field-error">{state.fields.note}</small>}
    </div>
    <div className="form-trap" aria-hidden="true"><label htmlFor={`${id}-office`}>Leave empty</label><input id={`${id}-office`} name="office" tabIndex={-1} autoComplete="off" /></div>
    <p className="form-note" id={`${id}-privacy`}>Use this form for scheduling only. Keep medical details for your consultation. <Link href="/privacy/">Appointment form privacy</Link></p>
    <button className="button" type="submit" disabled={pending}><Icon name={online ? "calendar" : "mail"} size={18} />{pending ? (online ? "Sending request…" : "Preparing request…") : online ? "Send appointment request" : "Prepare email request"}</button>
    {pending && <span className="sr-only" role="status">Processing your request</span>}
  </form>;
}
