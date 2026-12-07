import Link from "next/link";
import type { Dict } from "@/content/en";
import { brandMarks, type BrandKey } from "@/content/brandMarks";
import { clients, aiPartners, techPartners } from "@/content/clients";
import { ArrowUpRight, Quote, Shield } from "./Icons";
import { Reveal } from "./Reveal";

/** An official brand mark in its brand colours. Decorative: the name is always given as text too. */
export function BrandMark({ k, className = "" }: { k: BrandKey; className?: string }) {
  const m = brandMarks[k];
  return <svg viewBox={m.viewBox} fill="currentColor" aria-hidden="true" className={className} style={{ color: m.color }} dangerouslySetInnerHTML={{ __html: m.body }} />;
}

/** Client logo wall: official logos in full colour; clients without a logo file yet are typeset wordmarks. */
export function ClientWall({ title, dark = false }: { title: string; dark?: boolean }) {
  return (
    <div>
      <p className={`text-center font-mono text-xs tracking-[0.16em] uppercase ${dark ? "text-ash" : "text-muted"}`}>{title}</p>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14 sm:gap-y-8" dir="ltr">
        {clients.map((c) => (
          <li key={c.slug} className={`flex min-h-12 items-center gap-2.5 ${dark ? "text-bone" : "text-ink"}`}>
            {c.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={c.logo} alt={c.name} loading="lazy" className={`${c.logoClass ?? "h-10"} w-auto object-contain`} />
            ) : c.mark && c.markOnly ? (
              <>
                <BrandMark k={c.mark} className="h-12 w-16" />
                <span className="sr-only">{c.name}</span>
              </>
            ) : (
              <>
                {c.mark && <BrandMark k={c.mark} className="size-6 shrink-0" />}
                <span className="wordmark font-display text-lg leading-none font-extrabold tracking-tight whitespace-nowrap sm:text-xl">{c.name}</span>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Official AI partners (big cards) and technology partners (row). */
export function Partners({ t }: { t: Dict }) {
  const h = t.home;
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {aiPartners.map((p, i) => (
        <Reveal key={p.name} delay={i * 80} className="flex flex-col justify-between gap-12 rounded-3xl bg-white p-8 shadow-[0_1px_0_#E4E0D6] sm:p-10">
          <div className="flex items-center gap-4" dir="ltr">
            <BrandMark k={p.mark} className="size-12 shrink-0" />
            <span className="wordmark font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{p.name}</span>
            {"product" in p && (
              <span className="ms-auto flex items-center gap-2 rounded-full bg-sand px-3.5 py-2 text-sm font-semibold">
                <BrandMark k={p.product.mark} className="size-5" />
                <span className="text-ink">{p.product.name}</span>
              </span>
            )}
          </div>
          <p className="flex items-center gap-2 text-sm font-semibold text-bronze-deep">
            <Shield size={16} className="shrink-0" />
            {h.aiPartnerTiers[p.name]}
          </p>
        </Reveal>
      ))}
      <div className="lg:col-span-2">
        <p className="mt-6 font-mono text-xs tracking-[0.16em] text-muted uppercase">{h.techPartnersTitle}</p>
        <ul className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {techPartners.map((p, i) => (
            <Reveal as="li" key={p.name} delay={i * 60} className="flex flex-col gap-5 rounded-3xl border border-line p-6">
              <span className="flex items-center gap-3" dir="ltr">
                <BrandMark k={p.mark} className="h-8 w-auto max-w-12 shrink-0" />
                <span className="text-lg font-semibold">{p.name}</span>
              </span>
              <span className="text-sm text-ink-2">{h.techPartners[p.name]}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Awards and recognition, as typeset badges. */
export function Awards({ items, dark = false }: { items: { name: string; detail: string }[]; dark?: boolean }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((a, i) => (
        <Reveal as="li" key={a.name} delay={i * 60} className={`flex items-start gap-4 rounded-3xl p-6 ${dark ? "bg-graphite" : "bg-white shadow-[0_1px_0_#E4E0D6]"}`}>
          <span className={`flex size-11 shrink-0 items-center justify-center rounded-full border-2 ${dark ? "border-bronze text-bronze-light" : "border-ink text-bronze-deep"}`}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8" /></svg>
          </span>
          <span>
            <span className="wordmark block text-lg font-semibold" dir="ltr">{a.name}</span>
            <span className={`mt-1 block text-sm ${dark ? "text-ash" : "text-ink-2"}`}>{a.detail}</span>
          </span>
        </Reveal>
      ))}
    </ul>
  );
}

const storyTints = ["bg-ink text-bone", "bg-volt text-white", "bg-bronze-deep text-white"];

/** Featured success stories with client quotes. */
export function Stories({ t }: { t: Dict }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {t.workPage.stories.map((s, i) => (
        <Reveal as="article" key={s.client} delay={i * 80} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_1px_0_#E4E0D6]">
          <div className={`relative flex flex-col justify-between gap-10 p-7 ${storyTints[i % 3]}`}>
            <span className="wordmark font-display self-start text-3xl font-extrabold tracking-tight" dir="ltr">{s.client}</span>
            <span className="text-sm opacity-90">{s.industry}</span>
          </div>
          <div className="flex flex-1 flex-col p-7">
            <h3 className="font-display text-xl leading-snug font-bold tracking-tight">{s.title}</h3>
            <p className="mt-3 text-sm text-muted">{s.tags}</p>
            {s.quote && (
              <figure className="mt-auto pt-8">
                <div className="border-t border-line pt-6">
                <Quote size={24} className="text-bronze rtl:-scale-x-100" />
                <blockquote className="mt-3 leading-relaxed text-ink-2">{s.quote}</blockquote>
                <figcaption className="mt-3 text-sm font-semibold">{s.author}</figcaption>
                </div>
              </figure>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Results by industry, as a real table. Stacks on small screens. */
export function ResultsTable({ t, locale, limit }: { t: Dict; locale: "en" | "ar"; limit?: number }) {
  const w = t.workPage;
  const rows = limit ? w.results.slice(0, limit) : w.results;
  return (
    <table className="w-full border-collapse text-start">
      <thead className="max-md:sr-only">
        <tr className="border-b-2 border-ink">
          <th scope="col" className="w-[34%] py-4 pe-6 text-start font-mono text-xs font-normal tracking-[0.16em] text-muted uppercase">{w.industry}</th>
          <th scope="col" className="py-4 text-start font-mono text-xs font-normal tracking-[0.16em] text-muted uppercase">{w.result}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.industry + r.result.slice(0, 12)} className="border-b border-line max-md:flex max-md:flex-col max-md:gap-1.5 max-md:py-5">
            <th scope="row" className="py-5 pe-6 text-start align-top text-sm font-semibold text-bronze-deep max-md:p-0">{r.industry}</th>
            <td className="py-5 text-lg leading-snug max-md:p-0">
              {r.slug ? (
                <Link href={`/${locale}/work/${r.slug}`} className="group inline-flex items-start gap-2 underline decoration-bronze decoration-2 underline-offset-[6px] hover:decoration-ink">
                  <span>{r.result}</span>
                  <span className="sr-only"> ({w.casePage.view})</span>
                  <ArrowUpRight className="mt-1.5 shrink-0" />
                </Link>
              ) : r.result}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Case study list. */
export function CaseList({ t, locale }: { t: Dict; locale: "en" | "ar" }) {
  return (
    <ul className="grid gap-x-10 md:grid-cols-2">
      {t.workPage.caseStudies.map((c) => (
        <li key={c.title} className="border-b border-line py-6">
          <p className="text-sm font-semibold text-bronze-deep">{c.industry}</p>
          {c.slug ? (
            <Link href={`/${locale}/work/${c.slug}`} className="mt-2 flex items-start gap-3 font-display text-xl leading-snug font-bold tracking-tight underline decoration-bronze decoration-2 underline-offset-[6px] hover:decoration-ink">
              <span>{c.title}</span>
              <ArrowUpRight className="mt-1.5 shrink-0" />
            </Link>
          ) : (
            <p className="mt-2 font-display text-xl leading-snug font-bold tracking-tight">{c.title}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
