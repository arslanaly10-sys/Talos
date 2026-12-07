"use client";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import type { Dict } from "@/content/en";
import { Check } from "./Icons";
import { SplitButton } from "./SplitButton";

type Props = { f: Dict["contactPage"]["form"]; services: { slug: string; name: string }[]; locale: "en" | "ar" };

const noSubscribe = () => () => {};

const field = "mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-base outline-none transition-colors focus:border-ink";

export function ContactForm({ f, services, locale }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const serviceRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  // A guide or recording request (?topic=…) is lighter than a project brief.
  // Read after hydration (null on the server), so the static page and the first client render agree.
  const topic = useSyncExternalStore(noSubscribe, () => new URLSearchParams(window.location.search).get("topic"), () => null);
  const request = topic ? f.requests[topic] : undefined;

  // Preselect the service from ?service=… (links from service pages), and
  // prefill the message from ?topic=… (guide and webinar requests).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const s = q.get("service");
    if (s && serviceRef.current && services.some((x) => x.slug === s)) serviceRef.current.value = s;
    const tp = q.get("topic");
    const text = tp ? f.topics[tp] : undefined;
    if (text && messageRef.current && !messageRef.current.value) messageRef.current.value = text;
  }, [services, f.topics]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const serviceName = services.find((s) => s.slug === data.service)?.name ?? data.service;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, service: serviceName, locale, pageUri: window.location.href, pageName: document.title }),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div role="status" className="flex flex-col items-start gap-5 rounded-3xl bg-white p-10 shadow-[0_1px_0_#E4E0D6]">
        <span className="flex size-14 items-center justify-center rounded-full bg-bronze text-white"><Check size={26} /></span>
        <p className="text-2xl font-semibold">{f.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-3xl bg-white p-6 shadow-[0_1px_0_#E4E0D6] sm:grid-cols-2 sm:p-10">
      {request && (
        <div role="status" className="flex items-start gap-3 rounded-2xl bg-sand p-5 sm:col-span-2">
          <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-bronze text-white"><Check size={16} /></span>
          <p><span className="block font-semibold">{request.label}</span><span className="mt-1 block text-sm text-ink-2">{f.requestNote}</span></p>
        </div>
      )}
      <label className="text-sm font-medium">{f.firstName} *<input name="firstname" required autoComplete="given-name" className={field} /></label>
      <label className="text-sm font-medium">{f.lastName} *<input name="lastname" required autoComplete="family-name" className={field} /></label>
      <label className="text-sm font-medium">{f.email} *<input name="email" type="email" required autoComplete="email" dir="ltr" className={`${field} text-start`} /></label>
      <label className="text-sm font-medium">{f.company} *<input name="company" required autoComplete="organization" className={field} /></label>
      <label className="text-sm font-medium">{f.phone}<input name="phone" type="tel" autoComplete="tel" dir="ltr" className={`${field} text-start`} /></label>
      <label className="text-sm font-medium">{f.service}{request ? "" : " *"}
        <select ref={serviceRef} name="service" required={!request} defaultValue="" className={field}>
          <option value="" disabled>{f.servicePlaceholder}</option>
          {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
          <option value="other">{f.other}</option>
        </select>
      </label>
      <label className="text-sm font-medium sm:col-span-2">{request ? f.messageOptional : `${f.message} *`}<textarea ref={messageRef} name="message" required={!request} rows={request ? 3 : 5} className={field} /></label>
      <label className="flex items-start gap-3 text-sm text-ink-2 sm:col-span-2">
        <input type="checkbox" name="consent" value="yes" required className="mt-0.5 size-5 accent-bronze" />
        {f.consent}
      </label>
      <p className="-mt-2 text-sm text-muted sm:col-span-2">{f.privacy}</p>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <SplitButton type="submit" tone="ink" size="lg" disabled={status === "sending"}>
          {status === "sending" ? f.sending : request?.submit ?? f.submit}
        </SplitButton>
        {status === "error" && <p role="alert" className="font-medium text-[#B42318]">{f.error}</p>}
      </div>
    </form>
  );
}
