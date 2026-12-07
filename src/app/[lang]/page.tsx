import Link from "next/link";
import { getI18n } from "@/lib/i18n";
import { Hero } from "@/components/Hero";
import { ServiceRows, SupportServices, Stats, Certs, Faq } from "@/components/Blocks";
import { ClientWall, Partners, AwardsRow, Stories, ResultsTable } from "@/components/Proof";
import { SectionHead } from "@/components/Section";
import { SplitButton } from "@/components/SplitButton";
import { ArrowUpRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { coreServices, supportServices } from "@/content/en";

const textLink = "inline-flex shrink-0 items-center gap-2 self-start font-semibold underline decoration-bronze decoration-2 underline-offset-8 lg:self-auto";

/** Results rows picked for the home page: a spread of industries, the two full case studies included. */
const homeResults = [10, 9, 1, 0, 7, 15, 2, 11];

export default async function Home() {
  const { t, locale } = await getI18n();
  const h = t.home;
  const ai = h.ai;

  return (
    <>
      <Hero t={t} locale={locale} />

      {/* Services: four core practices in full, five supporting ones as a compact list */}
      <section id="services" className="scroll-mt-24 px-6 py-24 sm:px-10 lg:py-36">
        <div className="mx-auto max-w-[1328px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHead eyebrow={h.servicesEyebrow} title={h.servicesTitle} intro={h.servicesIntro} />
            <div className="flex flex-wrap items-center gap-6">
              <Link href={`/${locale}/services`} className={textLink}>{h.allServices} <ArrowUpRight /></Link>
              <SplitButton href={`/${locale}/contact`} tone="bronze">{h.talkToExpert}</SplitButton>
            </div>
          </div>
          <div className="mt-16"><ServiceRows t={t} locale={locale} only={coreServices} /></div>
          <div className="mt-12"><SupportServices t={t} locale={locale} only={supportServices} title={h.moreServices} start={coreServices.length} /></div>
        </div>
      </section>

      {/* AI practice */}
      <section className="bg-night px-6 py-24 text-bone sm:px-10 lg:py-36">
        <div className="mx-auto grid max-w-[1328px] gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="min-w-0">
            <SectionHead eyebrow={ai.eyebrow} title={ai.title} intro={ai.body} dark />
            <p className="mt-12 font-mono text-xs tracking-[0.16em] text-ash uppercase">{ai.listTitle}</p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {ai.list.map((x) => (
                <li key={x} className="flex items-center gap-2.5 rounded-full bg-graphite px-4 py-2.5 text-sm">
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-bronze-light" />
                  {x}
                </li>
              ))}
            </ul>
            <Link href={`/${locale}/services/ai-data`} className={`${textLink} mt-8`}>{ai.listLink} <ArrowUpRight /></Link>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-graphite-2 p-6">
              <p className="max-w-xs font-display text-lg leading-snug font-bold">{ai.paperTitle}</p>
              <SplitButton href={`/${locale}/contact?service=ai-data`} tone="outline-light">{ai.paperCta}</SplitButton>
            </div>
          </div>
          <Reveal className="flex min-w-0 flex-col rounded-3xl bg-graphite p-7 sm:p-10">
            <p className="text-sm font-semibold text-bronze-light">{ai.featureTag}</p>
            <p className="wordmark font-display mt-8 text-[clamp(72px,10vw,140px)] leading-none font-black tracking-tight" dir="ltr">
              {ai.featureStat.replace(/x$/, "")}<span className="text-bronze">x</span>
            </p>
            <h3 className="font-display mt-6 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">{ai.featureTitle}</h3>
            <p className="mt-5 text-lg leading-relaxed text-ash">{ai.featureBody}</p>
            <SplitButton href={`/${locale}/work`} className="mt-8 self-start">{ai.featureCta}</SplitButton>
            <div className="mt-auto border-t border-graphite-2 pt-6 max-lg:mt-10">
              <p className="font-mono text-xs tracking-[0.16em] text-ash uppercase">{ai.successTitle}</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {ai.success.map((s) => (
                  <li key={s.name}>
                    <Link href={`/${locale}/work`} className="block rounded-2xl bg-graphite-2/60 p-4 transition-colors hover:bg-graphite-2">
                      <span className="block font-semibold text-bone"><bdi>{s.name}</bdi></span>
                      <span className="mt-1 block text-sm text-ash">{s.metric}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Partners */}
      <section className="px-6 py-24 sm:px-10 lg:py-36">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={h.partnersEyebrow} title={h.aiPartnersTitle} intro={h.aiPartnersBody} />
          <div className="mt-16"><Partners t={t} /></div>
        </div>
      </section>

      {/* Work: stories, results and clients */}
      <section className="bg-sand px-6 py-24 sm:px-10 lg:py-36">
        <div className="mx-auto max-w-[1328px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHead eyebrow={h.storiesEyebrow} title={h.storiesTitle} />
            <Link href={`/${locale}/work`} className={textLink}>{h.storiesAll} <ArrowUpRight /></Link>
          </div>
          <div className="mt-16"><Stories t={t} /></div>
          <h3 className="font-display mt-24 text-2xl font-extrabold tracking-tight sm:text-3xl">{h.workSubhead}</h3>
          <div className="mt-8"><ResultsTable t={t} locale={locale} rows={homeResults} /></div>
          <div className="mt-24"><ClientWall title={h.clientsTitle} moreLabel={h.clientsMore} /></div>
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
          <div className="mt-6"><AwardsRow items={h.awards} /></div>
        </div>
      </section>

      {/* Enquiry strip + FAQ */}
      <section className="px-6 py-24 sm:px-10 lg:py-36">
        <div className="mx-auto max-w-[1328px]">
          <div className="flex flex-col justify-between gap-6 rounded-3xl bg-white p-8 shadow-[0_1px_0_#E4E0D6] sm:p-10 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">{h.enquiry.title}</h2>
              <p className="mt-3 max-w-2xl text-lg text-ink-2">{h.enquiry.body}</p>
            </div>
            <SplitButton href={`/${locale}/contact`} tone="bronze" className="shrink-0 self-start lg:self-auto">{h.talkToExpert}</SplitButton>
          </div>
          <div className="mt-24 grid gap-12 lg:grid-cols-[1fr_1.6fr]">
            <SectionHead eyebrow={h.faqEyebrow} title={h.faqTitle} />
            <Faq items={h.faq} />
          </div>
        </div>
      </section>
    </>
  );
}
