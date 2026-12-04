import Link from "next/link";
import type { Dict } from "@/content/en";
import { services, type ServiceSlug } from "@/content/en";
import { ArrowUpRight, Plus, serviceIcon, Shield } from "./Icons";
import { Reveal } from "./Reveal";
import { Scribble } from "./Scribble";

type L = "en" | "ar";

/** Big numbered list of services (Anubi-style rows). */
export function ServiceRows({ t, locale, only }: { t: Dict; locale: L; only?: readonly ServiceSlug[] }) {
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
              <span className="font-mono text-sm text-muted">0{i + 1}</span>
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

export function Stats({ t }: { t: Dict }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-graphite-2 lg:grid-cols-4">
      {t.home.stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 80} className="bg-graphite p-6 sm:p-8 lg:p-10">
          <div className="wordmark font-display text-[40px] font-black tracking-tight text-bone sm:text-6xl lg:text-7xl" dir="ltr">
            {s.value}<span className="text-bronze">{s.suffix}</span>
          </div>
          <div className="mt-4 text-ash">{s.label}</div>
        </Reveal>
      ))}
    </div>
  );
}

const caseTints = ["bg-ink text-bone", "bg-volt text-white", "bg-bronze-deep text-white", "bg-marker text-ink"];

export function WorkGrid({ t, limit }: { t: Dict; limit?: number }) {
  const cases = limit ? t.workPage.cases.slice(0, limit) : t.workPage.cases;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {cases.map((c, i) => (
        <Reveal key={i} delay={(i % 2) * 100} className={i % 2 ? "md:mt-20" : ""}>
          <article>
            <div className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl ${caseTints[i % 4]}`}>
              <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:48px_48px]" />
              <Scribble variant={i % 2 ? "loop" : "arrow"} animate={false} className="absolute -end-6 -bottom-6 w-48 opacity-60" />
              <span className="relative font-mono text-sm">{t.workPage.placeholderNote}</span>
            </div>
            <div className="mt-5">
              <h3 className="text-xl font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">{c.industry} · {c.service}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function LogoStrip({ title, placeholder }: { title: string; placeholder: string }) {
  return (
    <div>
      <p className="text-center font-mono text-xs tracking-[0.16em] text-muted uppercase">{title}</p>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex h-20 items-center justify-center rounded-2xl border border-dashed border-line font-mono text-xs text-muted">
            {placeholder.replace("]", ` ${i + 1}]`)}
          </div>
        ))}
      </div>
    </div>
  );
}

export function WhyGrid({ items }: { items: { title: string; body: string; proof: string }[] }) {
  return (
    <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
      {items.map((w, i) => (
        <Reveal key={w.title} delay={(i % 2) * 80} className="border-t-2 border-ink pt-7">
          <h3 className="font-display text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">{w.title}</h3>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-2">{w.body}</p>
          <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-bronze-deep">
            <Shield size={16} className="shrink-0" />
            {w.proof}
          </p>
        </Reveal>
      ))}
    </div>
  );
}

export function Certs({ items, dark = false }: { items: { name: string; detail: string }[]; dark?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
      {items.map((c, i) => (
        <Reveal key={c.name} delay={i * 60}>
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

export function Faq({ items }: { items: { q: string; a: string }[] }) {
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
        </details>
      ))}
    </div>
  );
}
