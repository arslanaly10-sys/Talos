import Link from "next/link";
import type { Dict } from "@/content/en";
import { services, type ServiceSlug } from "@/content/en";
import { ArrowUpRight, Plus, serviceIcon, Shield } from "./Icons";
import { Reveal } from "./Reveal";

type L = "en" | "ar";

/** Big numbered list of services (Anubi-style rows). */
export function ServiceRows({ t, locale, only, start = 0 }: { t: Dict; locale: L; only?: readonly ServiceSlug[]; start?: number }) {
  const list = only ?? services;
  const securityLabel = t.home.securityLabel;
  return (
    <ul className="border-t border-line">
      {list.map((s, i) => {
        const d = t.serviceDetails[s];
        const Icon = serviceIcon[s];
        return (
          <Reveal as="li" key={s} delay={i * 60}>
            <Link
              href={`/${locale}/services/${s}`}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-line py-7 transition-colors hover:bg-white sm:gap-8 sm:px-4 lg:grid-cols-[80px_1.2fr_1fr_auto] lg:py-10"
            >
              <span aria-hidden="true" className="font-mono text-sm text-muted" dir="ltr">{String((only ? services.indexOf(s) : start + i) + 1).padStart(2, "0")}</span>
              <span className="flex items-center gap-4">
                <span className="hidden size-14 items-center justify-center rounded-2xl bg-sand text-bronze transition-colors group-hover:bg-ink group-hover:text-bronze-light sm:flex">
                  <Icon size={26} />
                </span>
                <span className="flex flex-col gap-2">
                  <span className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">{d.name}</span>
                  <span className="flex items-center gap-1.5 text-sm font-medium text-bronze-deep">
                    <Shield size={14} className="shrink-0" />
                    <span className="sr-only">{securityLabel}: </span>
                    {d.security}
                  </span>
                  <span className="text-base text-ink-2 lg:hidden">{d.short}</span>
                </span>
              </span>
              <span className="hidden text-lg text-ink-2 lg:block">{d.short}</span>
              <span className="flex size-12 items-center justify-center rounded-full border-2 border-ink transition-colors group-hover:bg-bronze group-hover:border-bronze group-hover:text-white">
                <ArrowUpRight />
              </span>
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}

/** Supporting services as a compact two-column list under the core rows. */
export function SupportServices({ t, locale, only, title }: { t: Dict; locale: L; only: readonly ServiceSlug[]; title: string; start?: number }) {
  return (
    <div>
      <h3 className="font-mono text-xs tracking-[0.16em] text-muted uppercase">{title}</h3>
      <ul className="mt-5 grid gap-x-10 md:grid-cols-2 md:[&>li:last-child:nth-child(odd)]:col-span-2">
        {only.map((s) => {
          const d = t.serviceDetails[s];
          const Icon = serviceIcon[s];
          return (
            <li key={s}>
              <Link href={`/${locale}/services/${s}`} className="group flex items-center gap-4 border-b border-line py-5 transition-colors hover:bg-white sm:px-3">
                <span aria-hidden="true" className="font-mono text-sm text-muted" dir="ltr">{String(services.indexOf(s) + 1).padStart(2, "0")}</span>
                <Icon size={20} className="shrink-0 text-bronze" />
                <span className="flex flex-1 flex-col gap-1">
                  <span className="text-lg font-semibold">{d.name}</span>
                  <span className="text-[15px] leading-snug text-ink-2">{d.short}</span>
                  <span className="flex items-center gap-1.5 text-sm font-medium text-bronze-deep">
                    <Shield size={13} className="shrink-0" />
                    <span className="sr-only">{t.home.securityLabel}: </span>
                    {d.security}
                  </span>
                </span>
                <ArrowUpRight className="shrink-0" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Stats({ t }: { t: Dict }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-graphite-2 lg:grid-cols-4">
      {t.home.stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 80} className="bg-graphite p-6 sm:p-8 lg:p-10">
          <div className="wordmark font-display text-4xl font-black tracking-tight text-bone sm:text-6xl lg:text-7xl" dir="ltr">
            {s.value}<span className="text-bronze">{s.suffix}</span>
          </div>
          <div className="mt-4 text-ash">{s.label}</div>
        </Reveal>
      ))}
    </div>
  );
}

export function Certs({ items, dark = false }: { items: { name: string; detail: string }[]; dark?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
      {items.map((c, i) => (
        // An odd last badge centres itself in the two-column phone grid instead of sitting alone at the start.
        <Reveal key={c.name} delay={i * 60} className={i === items.length - 1 && items.length % 2 ? "max-md:col-span-2 max-md:mx-auto max-md:w-[calc(50%-0.5rem)]" : ""}>
          <div className={`flex h-full flex-col items-center rounded-3xl p-6 text-center ${dark ? "bg-graphite" : "bg-white shadow-[0_1px_0_#E4E0D6]"}`}>
            <div className={`flex size-24 items-center justify-center rounded-full border-[3px] ${dark ? "border-bronze text-bone" : "border-ink"}`}>
              <span className="wordmark font-display px-2 text-sm leading-tight font-extrabold" dir="ltr">{c.name}</span>
            </div>
            <p className={`mt-4 text-sm ${dark ? "text-ash" : "text-ink-2"}`}>{c.detail}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Faq({ items, relatedLabel }: { items: { q: string; a: string; links?: { href: string; label: string }[] }[]; relatedLabel?: string }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <details key={f.q} className="group py-2">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold sm:text-xl [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sand transition-transform group-open:rotate-45 group-open:bg-marker">
              <Plus />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 leading-relaxed text-ink-2">{f.a}</p>
          {f.links && f.links.length > 0 && (
            <p className="-mt-2 flex flex-wrap items-center gap-x-5 pb-6 text-sm">
              {relatedLabel && <span className="text-muted">{relatedLabel}:</span>}
              {f.links.map((l) => (
                <Link key={l.href} href={l.href} className="-my-3 inline-flex items-center gap-1.5 py-3 font-semibold underline decoration-bronze decoration-2 underline-offset-4">
                  {l.label} <ArrowUpRight />
                </Link>
              ))}
            </p>
          )}
        </details>
      ))}
    </div>
  );
}
