import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/meta";
import { getI18n } from "@/lib/i18n";
import { services, type ServiceSlug } from "@/content/en";
import { Eyebrow, SectionHead } from "@/components/Section";
import { ServiceRows } from "@/components/Blocks";
import { ResultsTable } from "@/components/Proof";
import { HeroVisual } from "@/components/HeroVisual";
import { ArrowUpRight, Check, serviceIcon, Shield } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SplitButton } from "@/components/SplitButton";
import { Approach } from "@/components/Approach";

const isService = (s: string): s is ServiceSlug => (services as readonly string[]).includes(s);

/** Rows of workPage.results that evidence each service, and its published case study if any. */
const proof: Record<ServiceSlug, { rows: number[]; caseSlug?: string }> = {
  "ai-data": { rows: [9, 10, 12] },
  "cloud-infrastructure": { rows: [15, 7, 8] },
  engineering: { rows: [0, 2, 5], caseSlug: "haversack" },
  cybersecurity: { rows: [1], caseSlug: "interstate" },
  "advisory-strategy": { rows: [10, 11, 3] },
  "solution-implementation": { rows: [4, 12] },
  "optimization-quality": { rows: [3, 14, 15] },
  "engagement-models": { rows: [5, 0, 11] },
  "business-enablement": { rows: [4, 13, 12] },
};

export async function generateStaticParams() {
  return services.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { t, locale } = await getI18n();
  if (!isService(slug)) return {};
  const d = t.serviceDetails[slug];
  return pageMeta(locale, `/services/${slug}`, d.name, d.short);
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { slug } = await params;
  if (!isService(slug)) notFound();
  const { t, locale } = await getI18n();
  const d = t.serviceDetails[slug];
  const Icon = serviceIcon[slug];
  const idx = services.indexOf(slug);
  const related = [1, 2, 3].map((n) => services[(idx + n) % services.length]);

  return (
    <>
      <section className="relative overflow-hidden px-6 pt-32 pb-14 sm:px-10 lg:pt-40 lg:pb-20">
        <div className="mx-auto grid max-w-[1328px] items-center gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <nav aria-label="Breadcrumb">
              <Eyebrow>
                <Link href={`/${locale}/services`} className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-bronze">{t.nav.services}</Link>
                <span aria-hidden="true" className="px-2">/</span>
                <span aria-current="page">{d.name}</span>
              </Eyebrow>
            </nav>
            <h1 className="font-display relative mt-6 inline-block text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-7xl lg:text-[88px]">
              {d.name}
            </h1>
            <p className="mt-10 max-w-2xl text-xl leading-relaxed text-ink-2 sm:text-2xl">{d.short}</p>
            <p className="mt-5 flex items-center gap-2 font-semibold text-bronze-deep"><Shield size={18} className="shrink-0" />{d.security}</p>
            <SplitButton href={`/${locale}/contact?service=${slug}`} size="lg" className="mt-10">{t.nav.cta}</SplitButton>
          </div>
          {/* The hero's living shield, carrying this service: one brand visual across the site. */}
          <div className="relative isolate mx-auto w-full max-w-[460px] overflow-hidden rounded-[32px] bg-night p-6 shadow-[0_40px_80px_-40px_rgba(15,17,21,0.6)]">
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_60%_35%,rgba(184,115,46,0.25),transparent_65%)]" />
            <HeroVisual>
              <div className="absolute bottom-[6%] start-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-white/10 bg-graphite/90 px-4 py-2.5 text-sm font-medium whitespace-nowrap text-bone backdrop-blur-md rtl:translate-x-1/2">
                <span className="text-bronze-light"><Icon size={18} /></span>
                {d.name}
              </div>
            </HeroVisual>
          </div>
        </div>
      </section>

      <section className="px-6 pb-16 sm:px-10 lg:pb-24">
        <div className="mx-auto grid max-w-[1328px] gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHead eyebrow={d.name} title={t.servicesPage.capabilities} className="lg:sticky lg:top-28 lg:self-start" />
          <div className="space-y-12">
            {("groups" in d ? d.groups : [{ title: "", items: d.items.map((_, i) => i) }]).map((g) => (
              <div key={g.title || "all"}>
                {g.title && <h3 className="mb-4 font-semibold text-bronze-deep">{g.title}</h3>}
                <ul className="grid gap-3 sm:grid-cols-2">
                  {g.items.map((n, i) => {
                    const c = d.items[n];
                    return (
                      <Reveal as="li" key={c.name} delay={(i % 4) * 50} className="flex items-start gap-3 rounded-2xl bg-white p-5 shadow-[0_1px_0_#E4E0D6]">
                        <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-bronze-deep text-white"><Check size={15} /></span>
                        <span>
                          <span className="block font-semibold">{c.name}</span>
                          <span className="mt-1 block text-sm leading-relaxed text-ink-2">{c.body}</span>
                        </span>
                      </Reveal>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={t.home.resultsEyebrow} title={t.servicesPage.proofTitle} />
          <div className="mt-12"><ResultsTable t={t} locale={locale} rows={proof[slug].rows} /></div>
          {proof[slug].caseSlug && (
            <Link href={`/${locale}/work/${proof[slug].caseSlug}`} className="mt-10 inline-flex items-center gap-2 py-2.5 font-semibold underline decoration-bronze decoration-2 underline-offset-8 hover:decoration-ink">
              {t.servicesPage.proofCase} <ArrowUpRight />
            </Link>
          )}
        </div>
      </section>

      <Approach t={t} />

      <section className="px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1328px]">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{t.servicesPage.related}</h2>
          <div className="mt-10"><ServiceRows t={t} locale={locale} only={related} /></div>
        </div>
      </section>
    </>
  );
}
