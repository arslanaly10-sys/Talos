import Link from "next/link";
import { getI18n } from "@/lib/i18n";
import { Hero } from "@/components/Hero";
import { ServiceRows, Stats, Certs, Faq } from "@/components/Blocks";
import { ClientWall, Partners, Awards, Stories, ResultsTable } from "@/components/Proof";
import { SectionHead } from "@/components/Section";
import { SplitButton } from "@/components/SplitButton";
import { ArrowUpRight, Check } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

const textLink = "inline-flex shrink-0 items-center gap-2 self-start font-semibold underline decoration-bronze decoration-2 underline-offset-8 lg:self-auto";

export default async function Home() {
  const { t, locale } = await getI18n();
  const h = t.home;
  const ai = h.ai;

  return (
    <>
      <Hero t={t} locale={locale} />

      <section className="px-6 pt-8 pb-4 sm:px-10">
        <div className="mx-auto max-w-[1328px]"><ClientWall title={h.clientsTitle} /></div>
      </section>

      <section id="services" className="scroll-mt-24 px-6 py-24 sm:px-10 lg:py-36">
        <div className="mx-auto max-w-[1328px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHead eyebrow={h.servicesEyebrow} title={h.servicesTitle} intro={h.servicesIntro} />
            <div className="flex flex-wrap items-center gap-6">
              <Link href={`/${locale}/services`} className={textLink}>{h.allServices} <ArrowUpRight /></Link>
              <SplitButton href={`/${locale}/contact`} tone="ink">{h.talkToExpert}</SplitButton>
            </div>
          </div>
          <div className="mt-16"><ServiceRows t={t} locale={locale} /></div>
        </div>
      </section>

      {/* AI practice */}
      <section className="bg-night px-6 py-24 text-bone sm:px-10 lg:py-36">
        <div className="mx-auto grid max-w-[1328px] gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHead eyebrow={ai.eyebrow} title={ai.title} intro={ai.body} dark />
            <p className="mt-12 font-mono text-xs tracking-[0.16em] text-ash uppercase">{ai.listTitle}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {ai.list.map((x) => (
                <li key={x}>
                  <Link href={`/${locale}/services/ai-data`} className="flex h-full items-start gap-3 rounded-2xl bg-graphite p-4 transition-colors hover:bg-graphite-2">
                    <Check size={18} className="mt-0.5 shrink-0 text-signal" />
                    <span>{x}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-graphite-2 p-6">
              <p className="max-w-xs font-display text-lg leading-snug font-bold">{ai.paperTitle}</p>
              <SplitButton href={`/${locale}/contact?service=ai-data`} tone="outline-light">{ai.paperCta}</SplitButton>
            </div>
          </div>
          <Reveal className="flex flex-col rounded-3xl bg-graphite p-8 sm:p-10">
            <p className="text-sm font-semibold text-bronze-light">{ai.featureTag}</p>
            <p className="wordmark font-display mt-8 text-[clamp(72px,10vw,140px)] leading-none font-black tracking-tight" dir="ltr">25<span className="text-bronze">%</span></p>
            <h3 className="font-display mt-6 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">{ai.featureTitle}</h3>
            <p className="mt-5 text-lg leading-relaxed text-ash">{ai.featureBody}</p>
            <SplitButton href={`/${locale}/work`} className="mt-8 self-start">{ai.featureCta}</SplitButton>
            <div className="mt-auto border-t border-graphite-2 pt-6 max-lg:mt-10">
              <p className="font-mono text-xs tracking-[0.16em] text-ash uppercase">{ai.successTitle}</p>
              <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {ai.success.map((s) => <span key={s} dir="ltr" className="wordmark font-display text-xl font-extrabold">{s}</span>)}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:py-36">
        <div className="mx-auto max-w-[1328px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHead eyebrow={h.storiesEyebrow} title={h.storiesTitle} />
            <Link href={`/${locale}/work`} className={textLink}>{h.storiesAll} <ArrowUpRight /></Link>
          </div>
          <div className="mt-16"><Stories t={t} /></div>
        </div>
      </section>

      {/* Evidence: numbers, certifications and awards */}
      <section className="bg-night px-6 py-24 text-bone sm:px-10 lg:py-36">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={h.statsEyebrow} title={h.statsTitle} dark />
          <div className="mt-16"><Stats t={t} /></div>
          <p className="mt-16 font-mono text-xs tracking-[0.16em] text-ash uppercase">{h.certsTitle}</p>
          <div className="mt-6"><Certs items={h.certs} dark /></div>
          <p className="mt-16 font-mono text-xs tracking-[0.16em] text-ash uppercase">{h.awardsTitle}</p>
          <div className="mt-6"><Awards items={h.awards} dark /></div>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:py-36">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={h.partnersEyebrow} title={h.aiPartnersTitle} intro={h.aiPartnersBody} />
          <div className="mt-16"><Partners t={t} /></div>
        </div>
      </section>

      <section className="bg-sand px-6 py-24 sm:px-10 lg:py-36">
        <div className="mx-auto max-w-[1328px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHead eyebrow={h.resultsEyebrow} title={h.resultsTitle} />
            <Link href={`/${locale}/work`} className={textLink}>{h.storiesAll} <ArrowUpRight /></Link>
          </div>
          <div className="mt-14"><ResultsTable t={t} locale={locale} limit={8} /></div>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:py-36">
        <div className="mx-auto grid max-w-[1328px] gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHead eyebrow={h.faqEyebrow} title={h.faqTitle} />
          <Faq items={h.faq} />
        </div>
      </section>
    </>
  );
}
