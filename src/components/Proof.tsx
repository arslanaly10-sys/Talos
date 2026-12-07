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

/**
 * Client logo wall: official logos in full colour, each in the same size box so
 * the band reads evenly. Clients with no logo file yet appear as one quiet line
 * of names (never fake wordmarks). `only` curates a short row and links to the rest.
 */
export function ClientWall({ title, moreLabel, dark = false, only, more }: { title: string; moreLabel?: string; dark?: boolean; only?: string[]; more?: { href: string; label: string } }) {
  const withLogo = only
    ? only.map((s) => clients.find((c) => c.slug === s)).filter((c): c is (typeof clients)[number] => Boolean(c))
    : clients.filter((c) => c.logo || c.mark);
  const names = only ? [] : clients.filter((c) => !c.logo && !c.mark);
  return (
    <div>
      <p className={`text-center font-mono text-xs tracking-[0.16em] uppercase ${dark ? "text-ash" : "text-muted"}`}>{title}</p>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-4" dir="ltr">
        {withLogo.map((c) => (
          <li key={c.slug} className={`flex h-16 w-36 items-center justify-center gap-2 sm:w-40 ${dark ? "text-bone" : "text-ink"}`}>
            {c.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={c.logo} alt={c.name} loading="lazy" className={`${c.logoClass ?? "h-10"} max-h-14 max-w-full object-contain`} />
            ) : c.mark && c.markOnly ? (
              <>
                <BrandMark k={c.mark} className="h-10 w-14" />
                <span className="sr-only">{c.name}</span>
              </>
            ) : (
              <>
                {c.mark && <BrandMark k={c.mark} className="size-7 shrink-0" />}
                <span className="text-xl leading-none font-bold tracking-tight whitespace-nowrap">{c.name}</span>
              </>
            )}
          </li>
        ))}
      </ul>
      {names.length > 0 && (
        <p className={`mx-auto mt-10 max-w-4xl text-center text-[15px] leading-relaxed ${dark ? "text-ash" : "text-muted"}`}>
          {moreLabel && <span className="font-semibold">{moreLabel} </span>}
          <span dir="ltr">{names.map((c) => c.name).join(" · ")}</span>
        </p>
      )}
      {more && (
        <p className="mt-8 text-center">
          <Link href={more.href} className="-my-2.5 inline-flex items-center gap-2 py-2.5 font-semibold underline decoration-bronze decoration-2 underline-offset-8">
            {more.label} <ArrowUpRight />
          </Link>
        </p>
      )}
    </div>
  );
}

/** Official AI partners (big cards) and technology partners (row). */
export function Partners({ t, compact = false }: { t: Dict; compact?: boolean }) {
  const h = t.home;
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {aiPartners.map((p, i) => (
        <Reveal key={p.name} delay={i * 80} className={`flex min-w-0 flex-col justify-between ${compact ? "gap-6" : "gap-12"} rounded-3xl bg-white p-7 shadow-[0_1px_0_#E4E0D6] ${compact ? "sm:p-8" : "sm:p-10"}`}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3" dir="ltr">
            <BrandMark k={p.mark} className="size-10 shrink-0 sm:size-12" />
            <span className="text-2xl font-bold tracking-tight sm:text-3xl">{p.name}</span>
            {"product" in p && (
              // Below sm the pill drops under the name, start-aligned, instead of floating to the far edge.
              <span className="flex max-sm:w-full sm:ms-auto">
                <span className="flex items-center gap-2 rounded-full bg-sand px-3.5 py-2 text-sm font-semibold">
                  <BrandMark k={p.product.mark} className="size-5" />
                  <span className="text-ink">{p.product.name}</span>
                </span>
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
        <ul className="mt-5 grid gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
          {techPartners.map((p, i) => (
            <Reveal as="li" key={p.name} delay={i * 60} className="flex min-w-0 flex-col gap-5 rounded-3xl border border-line p-5 sm:p-6">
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

/** Awards as a compact typeset row: name in bold, detail quiet. */
export function AwardsRow({ items }: { items: { name: string; detail: string }[] }) {
  return (
    <ul className="grid gap-x-10 border-t border-graphite-2 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((a) => (
        <li key={a.name} className="flex items-baseline gap-3 border-b border-graphite-2 py-4">
          <span className="font-semibold text-bone" dir="ltr">{a.name}</span>
          <span className="text-sm text-ash">{a.detail}</span>
        </li>
      ))}
    </ul>
  );
}

const storyTints = ["bg-ink text-bone", "bg-sand text-ink", "bg-bronze-deep text-white"];

/** Featured success stories with client quotes. */
export function Stories({ t, locale }: { t: Dict; locale: "en" | "ar" }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {t.workPage.stories.map((s, i) => (
        <Reveal as="article" key={s.client} delay={i * 80} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_1px_0_#E4E0D6]">
          <div className={`relative flex flex-col justify-between gap-10 p-7 ${storyTints[i % 3]}`}>
            <span className="flex items-baseline justify-between gap-4">
              <span className="self-start text-xl font-bold tracking-tight" dir="ltr">{s.client}</span>
              <span className="text-end text-sm opacity-90">{s.industry}</span>
            </span>
            <span className="flex items-end gap-3">
              <span className="wordmark font-display text-6xl leading-none font-black tracking-tight" dir="ltr">{s.highlight}</span>
              <span className="max-w-40 pb-1 text-sm leading-snug font-semibold">{s.highlightLabel}</span>
            </span>
          </div>
          <div className="flex flex-1 flex-col p-7">
            <h3 className="font-display text-xl leading-snug font-bold tracking-tight">{s.title}</h3>
            {s.quote ? (
              <figure className="mt-auto pt-8">
                <div className="border-t border-line pt-6">
                <Quote size={24} className="text-bronze rtl:-scale-x-100" />
                <blockquote className="mt-3 leading-relaxed text-ink-2">{s.quote}</blockquote>
                <figcaption className="mt-3 text-sm font-semibold">{s.author}</figcaption>
                </div>
              </figure>
            ) : (
              // No published quote: offer the conversation instead of leaving the card half empty.
              <div className="mt-auto pt-8">
                <div className="border-t border-line pt-6">
                  <Link href={`/${locale}/contact`} className="-my-2.5 inline-flex items-center gap-2 py-2.5 font-semibold underline decoration-bronze decoration-2 underline-offset-8">
                    {t.home.storyAsk} <ArrowUpRight />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Results by industry, as a real table. Stacks on small screens. */
export function ResultsTable({ t, locale, limit, rows: pick }: { t: Dict; locale: "en" | "ar"; limit?: number; rows?: number[] }) {
  const w = t.workPage;
  const rows = pick ? pick.map((i) => w.results[i]).filter(Boolean) : limit ? w.results.slice(0, limit) : w.results;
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

/**
 * Case studies: the published ones as large linked cards, every other project as a quiet list,
 * so nothing that looks like a link is a dead end.
 */
export function CaseList({ t, locale }: { t: Dict; locale: "en" | "ar" }) {
  const w = t.workPage;
  const linked = w.caseStudies.filter((c) => c.slug);
  const rest = w.caseStudies.filter((c) => !c.slug);
  return (
    <>
      <ul className="grid gap-6 md:grid-cols-2">
        {linked.map((c) => (
          <li key={c.title}>
            <Link href={`/${locale}/work/${c.slug}`} className="group flex h-full flex-col justify-between gap-12 rounded-3xl bg-night p-8 text-bone transition-colors hover:bg-graphite sm:p-10">
              <span>
                <span className="text-sm font-semibold text-bronze-light">{c.industry}</span>
                <span className="mt-4 block font-display text-2xl leading-snug font-bold tracking-tight text-white sm:text-[28px]">{c.title}</span>
              </span>
              <span className="inline-flex items-center gap-2 font-semibold underline decoration-bronze-light decoration-2 underline-offset-8">
                {w.casePage.view} <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {rest.length > 0 && (
        <div className="mt-16">
          <h3 className="text-lg font-semibold">{w.moreProjects}</h3>
          <ul className="mt-4 grid gap-x-10 md:grid-cols-2">
            {rest.map((c) => (
              <li key={c.title} className="border-b border-line py-4">
                <p className="text-sm font-semibold text-bronze-deep">{c.industry}</p>
                <p className="mt-1 leading-snug text-ink-2">{c.title}</p>
              </li>
            ))}
          </ul>
          <Link href={`/${locale}/contact`} className="mt-8 inline-flex items-center gap-2 py-2.5 font-semibold underline decoration-bronze decoration-2 underline-offset-8 hover:decoration-ink">
            {w.askAboutAny} <ArrowUpRight />
          </Link>
        </div>
      )}
    </>
  );
}
