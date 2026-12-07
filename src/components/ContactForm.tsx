"use client";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import type { Dict } from "@/content/en";
import { Check } from "./Icons";
import { SplitButton } from "./SplitButton";

type Props = { f: Dict["contactPage"]["form"]; services: { slug: string; name: string }[]; locale: "en" | "ar" };
type Errors = Partial<Record<"firstname" | "lastname" | "email" | "company" | "phone" | "service" | "message" | "consent", string>>;

const noSubscribe = () => () => {};
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+\d][\d\s()\-.]{5,24}$/;

const field = "mt-2 w-full rounded-2xl border bg-white px-4 py-3.5 text-base outline-none transition-colors focus:border-ink aria-[invalid=true]:border-[#B42318]";

/** Field wrapper: label, control, and an error tied to the control with aria-describedby. */
function Field({ id, label, error, className = "", children }: { id: string; label: string; error?: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-[#B42318]">{error}</p>}
    </div>
  );
}

export function ContactForm({ f, services, locale }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error" | "limited">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  // When the form was shown: submissions faster than a person can type are treated as bots.
  const startedRef = useRef(0);
  // A guide or recording request (?topic=…) is lighter than a project brief.
  // Read after hydration (null on the server), so the static page and the first client render agree.
  const topic = useSyncExternalStore(noSubscribe, () => new URLSearchParams(window.location.search).get("topic"), () => null);
  const request = topic ? f.requests[topic] : undefined;

  // Preselect the service from ?service=… and prefill the message from ?topic=….
  useEffect(() => {
    startedRef.current = Date.now();
    const q = new URLSearchParams(window.location.search);
    const s = q.get("service");
    if (s && serviceRef.current && services.some((x) => x.slug === s)) serviceRef.current.value = s;
    const tp = q.get("topic");
    const text = tp ? f.topics[tp] : undefined;
    if (text && messageRef.current && !messageRef.current.value) messageRef.current.value = text;
  }, [services, f.topics]);

  function validate(d: Record<string, string>): Errors {
    const e: Errors = {};
    const E = f.errors;
    if (!d.firstname?.trim()) e.firstname = E.required;
    if (!d.lastname?.trim()) e.lastname = E.required;
    if (!d.email?.trim()) e.email = E.required;
    else if (!EMAIL.test(d.email.trim())) e.email = E.email;
    if (!d.company?.trim()) e.company = E.required;
    if (d.phone?.trim() && !PHONE.test(d.phone.trim())) e.phone = E.phone;
    if (!request && !d.service) e.service = E.required;
    if (!request) {
      if (!d.message?.trim()) e.message = E.required;
      else if (d.message.trim().length < 10) e.message = E.short;
    }
    if (d.consent !== "yes") e.consent = E.consent;
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const serviceName = services.find((s) => s.slug === data.service)?.name ?? data.service;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, service: serviceName, topic: topic ?? "", locale, elapsed: Date.now() - startedRef.current, pageUri: window.location.href, pageName: document.title }),
      });
      if (res.status === 429) return setStatus("limited");
      if (!res.ok) throw new Error();
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  // Clear a field's error as soon as the person fixes it.
  function onInput(name: keyof Errors) {
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  }

  if (status === "ok") {
    return (
      <div role="status" className="flex flex-col items-start gap-5 rounded-3xl bg-white p-10 shadow-[0_1px_0_#E4E0D6]">
        <span className="flex size-14 items-center justify-center rounded-full bg-bronze text-white"><Check size={26} /></span>
        <p className="text-2xl font-semibold">{f.success}</p>
      </div>
    );
  }

  const a = (name: keyof Errors) => ({
    id: `cf-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `cf-${name}-error` : undefined,
    onInput: () => onInput(name),
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative grid gap-5 rounded-3xl bg-white p-6 shadow-[0_1px_0_#E4E0D6] sm:grid-cols-2 sm:p-10">
      {request && (
        <div role="status" className="flex items-start gap-3 rounded-2xl bg-sand p-5 sm:col-span-2">
          <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-bronze text-white"><Check size={16} /></span>
          <p><span className="block font-semibold">{request.label}</span><span className="mt-1 block text-sm text-ink-2">{f.requestNote}</span></p>
        </div>
      )}
      <Field id="cf-firstname" label={`${f.firstName} *`} error={errors.firstname}>
        <input {...a("firstname")} required maxLength={100} autoComplete="given-name" className={`${field} border-line`} />
      </Field>
      <Field id="cf-lastname" label={`${f.lastName} *`} error={errors.lastname}>
        <input {...a("lastname")} required maxLength={100} autoComplete="family-name" className={`${field} border-line`} />
      </Field>
      <Field id="cf-email" label={`${f.email} *`} error={errors.email}>
        <input {...a("email")} type="email" required maxLength={200} autoComplete="email" dir="ltr" className={`${field} border-line text-start`} />
      </Field>
      <Field id="cf-company" label={`${f.company} *`} error={errors.company}>
        <input {...a("company")} required maxLength={200} autoComplete="organization" className={`${field} border-line`} />
      </Field>
      <Field id="cf-phone" label={f.phone} error={errors.phone}>
        <input {...a("phone")} type="tel" maxLength={30} autoComplete="tel" dir="ltr" className={`${field} border-line text-start`} />
      </Field>
      <Field id="cf-service" label={`${f.service}${request ? "" : " *"}`} error={errors.service}>
        <select {...a("service")} ref={serviceRef} required={!request} defaultValue="" onChange={() => onInput("service")} className={`${field} border-line`}>
          <option value="" disabled>{f.servicePlaceholder}</option>
          {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
          <option value="other">{f.other}</option>
        </select>
      </Field>
      <Field id="cf-message" label={request ? f.messageOptional : `${f.message} *`} error={errors.message} className="sm:col-span-2">
        <textarea {...a("message")} ref={messageRef} required={!request} maxLength={5000} rows={request ? 3 : 5} className={`${field} border-line`} />
      </Field>

      {/* Honeypot: hidden from people and assistive tech; bots that fill every field get caught. */}
      <div aria-hidden="true" className="pointer-events-none absolute size-0 overflow-hidden opacity-0">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
      </div>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm text-ink-2">
          <input type="checkbox" value="yes" required className="mt-0.5 size-5 accent-bronze" {...a("consent")} id="cf-consent" />
          {f.consent}
        </label>
        {errors.consent && <p id="cf-consent-error" className="mt-1.5 ps-8 text-sm font-medium text-[#B42318]">{errors.consent}</p>}
        <p className="mt-3 text-sm text-muted">{f.privacy}</p>
      </div>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <SplitButton type="submit" tone="ink" size="lg" disabled={status === "sending"}>
          {status === "sending" ? f.sending : request?.submit ?? f.submit}
        </SplitButton>
        {status === "error" && <p role="alert" className="font-medium text-[#B42318]">{f.error}</p>}
        {status === "limited" && <p role="alert" className="font-medium text-[#B42318]">{f.errors.tooMany}</p>}
      </div>
    </form>
  );
}
