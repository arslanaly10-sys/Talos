import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/meta";
import { getI18n } from "@/lib/i18n";
import en from "@/content/en";
import { Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { SplitButton } from "@/components/SplitButton";
import { ArrowUpRight, Check } from "@/components/Icons";

type CaseSlug = keyof typeof en.workPage.casePages;
const caseSlugs = Object.keys(en.workPage.casePages) as CaseSlug[];
const isCase = (s: string): s is CaseSlug => (caseSlugs as string[]).includes(s);

export async function generateStaticParams() {
  return caseSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!isCase(slug)) return {};
  const { t, locale } = await getI18n();
  const c = t.workPage.casePages[slug];
  return pageMeta(locale, `/work/${slug}`, `${c.client}: ${t.workPage.casePage.label}`, c.title);
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">{children}</h2>;
}

export default async function CaseStudy({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { slug } = await params;
  if (!isCase(slug)) notFound();
  const { t, locale } = await getI18n();
  const L = t.workPage.casePage;
  const c = t.workPage.casePages[slug];
  const service = t.serviceDetails[c.service];

  return (
    <article>
      {/* Header */}
      <header className="px-6 pt-32 pb-12 sm:px-10 lg:pt-40 lg:pb-16">
        <div className="mx-auto max-w-[1328px]">
          <Eyebrow>
            <Link href={`/${locale}/work`} className="hover:text-ink">{L.back}</Link>
            <span aria-hidden="true">/</span>
            {L.label}
          </Eyebrow>
          {c.logo ? (
            <Image src={c.logo} alt={c.client} width={c.logoSize[0]} height={c.logoSize[1]} className="mt-10 h-10 w-auto" priority />
          ) : (
            <p className="wordmark font-display mt-10 text-2xl font-extrabold tracking-tight" dir="ltr">{c.client}</p>
          )}
          <h1 className="font-display mt-8 max-w-5xl text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">{c.title}</h1>
          <dl className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-xs tracking-[0.16em] text-muted uppercase">{L.industry}</dt>
              <dd className="mt-2 font-semibold">{c.industry}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs tracking-[0.16em] text-muted uppercase">{L.projectType}</dt>
              <dd className="mt-2 font-semibold">{c.projectType}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs tracking-[0.16em] text-muted uppercase">{L.service}</dt>
              <dd className="mt-2">
                <Link href={`/${locale}/services/${c.service}`} className="inline-flex items-center gap-2 font-semibold underline decoration-bronze decoration-2 underline-offset-[6px]">
                  {service.name} <ArrowUpRight />
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </header>

      {c.image && (
        <div className="px-6 sm:px-10">
          <div className="relative mx-auto aspect-[16/9] max-w-[1328px] overflow-hidden rounded-3xl bg-ink sm:aspect-[2/1]">
            <Image src={c.image} alt={c.imageAlt} fill priority sizes="(min-width: 1400px) 1328px, 100vw" className="object-cover" />
          </div>
        </div>
      )}

      {/* Results */}
      <section aria-labelledby="results" className={`${c.image ? "mt-16" : ""} bg-night px-6 py-16 text-bone sm:px-10 lg:py-24`}>
        <div className="mx-auto max-w-[1328px]">
          <Eyebrow dark><span id="results">{L.results}</span></Eyebrow>
          <ul className={`mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-graphite-2 sm:grid-cols-2 ${c.stats.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {c.stats.map((s, i) => (
              <Reveal as="li" key={s.value} delay={i * 80} className="bg-graphite p-8 lg:p-10">
                <p className="wordmark font-display text-5xl font-black tracking-tight whitespace-nowrap text-bone sm:text-[44px] xl:text-5xl" dir="auto">{s.value}</p>
                <p className="mt-4 text-ash">{s.label}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Story */}
      <div className="px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1328px] gap-14">
          <section className="grid gap-8 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
            <H2>{L.summary}</H2>
            <div className="space-y-6 text-lg leading-relaxed text-ink-2">
              {c.summary.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              {c.summaryPoints.length > 0 && (
                <ul className="space-y-3">
                  {c.summaryPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-3">
                      <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-bronze-deep text-white"><Check size={13} /></span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section className="grid gap-8 border-t border-line pt-14 lg:pt-16 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
            <H2>{L.challenge}</H2>
            <div>
              <div className="space-y-6 text-lg leading-relaxed text-ink-2">
                {c.challenge.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              </div>
              {c.challenge.needsTitle && <h3 className="font-display mt-10 text-xl font-bold tracking-tight">{c.challenge.needsTitle}</h3>}
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {c.challenge.needs.map((n) => (
                  <li key={n} className="rounded-2xl border border-line p-5 font-semibold">{n}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="grid gap-8 border-t border-line pt-14 lg:pt-16 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
            <H2>{L.solution}</H2>
            <div className="grid gap-12">
              {c.solution.map((g) => (
                <div key={g.title}>
                  <h3 className="font-display text-xl leading-snug font-bold tracking-tight sm:text-2xl">{g.title}</h3>
                  {g.body && <p className="mt-4 text-lg leading-relaxed text-ink-2">{g.body}</p>}
                  {g.points.length > 0 && <ul className="mt-5 space-y-3">
                    {g.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 leading-relaxed text-ink-2">
                        <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-bronze-deep text-white"><Check size={13} /></span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>}
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-8 border-t border-line pt-14 lg:pt-16 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
            <H2>{L.outcome}</H2>
            <div className="space-y-6">
              {c.outcome.map((p, i) => (
                <p key={p.slice(0, 24)} className={i === 0 ? "text-xl leading-snug font-semibold text-ink sm:text-[22px]" : "text-lg leading-relaxed text-ink-2"}>{p}</p>
              ))}
            </div>
          </section>

          <section className="grid gap-8 border-t border-line pt-14 lg:pt-16 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
            <H2>{L.tools}</H2>
            <dl className="grid gap-8 sm:grid-cols-2">
              {c.tools.map((g) => (
                <div key={g.group}>
                  <dt className="font-mono text-xs tracking-[0.16em] text-muted uppercase">{g.group}</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {g.items.map((x) => <span key={x} className="rounded-full bg-sand px-3.5 py-1.5 text-sm font-medium">{x}</span>)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="flex flex-wrap items-center gap-6 border-t border-line pt-14">
            <SplitButton href={`/${locale}/contact?service=${c.service}`} size="lg">{L.cta}</SplitButton>
            <Link href={`/${locale}/work`} className="inline-flex items-center gap-2 font-semibold underline decoration-bronze decoration-2 underline-offset-8">{L.back} <ArrowUpRight /></Link>
          </div>
        </div>
      </div>
    </article>
  );
}
