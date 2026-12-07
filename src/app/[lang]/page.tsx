import Link from "next/link";
import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { Hero, heroLogoSlugs } from "@/components/Hero";
import { clients } from "@/content/clients";
import { ServiceRows, SupportServices, Certs, Faq } from "@/components/Blocks";
import { ClientWall, Partners, AwardsRow, Stories } from "@/components/Proof";
import { SectionHead } from "@/components/Section";
import { SplitButton } from "@/components/SplitButton";
import { ArrowUpRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { coreServices, supportServices, guideSlug, type ServiceSlug } from "@/content/en";

/* py/-my enlarges the tap target to 44px without moving anything. */
const textLink = "-my-2.5 inline-flex shrink-0 items-center gap-2 self-start py-2.5 font-semibold underline decoration-bronze decoration-2 underline-offset-8 lg:self-auto";

/** Services each FAQ answer points to, in FAQ order. */
const faqServices: ServiceSlug[][] = [["engagement-models"], [], ["cybersecurity"], ["ai-data"], ["cloud-infrastructure"], ["solution-implementation"]];
/** One row of client logos not already shown in the hero. */
const homeLogos = ["interstate", "haversack", "signal", "groupon", "abb", "canvs"];
const moreClients = clients.length - heroLogoSlugs.length - homeLogos.length;

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  const m = pageMeta(locale, "", undefined, t.meta.description);
  return { ...m, openGraph: { ...m.openGraph, title: t.meta.title }, twitter: { ...m.twitter, title: t.meta.title } };
}

export default async function Home() {
  const { t, locale } = await getI18n();
  const h = t.home;
  const ai = h.ai;

  return (
    <>
      <Hero t={t} locale={locale} />

      {/* Services: four core practices in full, five supporting ones as a compact list */}
      <section id="services" className="scroll-mt-24 px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1328px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHead eyebrow={h.servicesEyebrow} title={h.servicesTitle} intro={h.servicesIntro} />
            <Link href={`/${locale}/services`} className={textLink}>{h.allServices} <ArrowUpRight /></Link>
          </div>
          <div className="mt-12"><ServiceRows t={t} locale={locale} only={coreServices} /></div>
          <div className="mt-12"><SupportServices t={t} locale={locale} only={supportServices} title={h.moreServices} start={coreServices.length} /></div>
        </div>
      </section>

      {/* AI practice */}
      <section className="bg-night px-6 py-16 text-bone sm:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1328px] gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="min-w-0">
            <SectionHead eyebrow={ai.eyebrow} title={ai.title} mark={ai.titleMark} intro={ai.body} dark />
            <p className="mt-12 font-mono text-xs tracking-[0.16em] text-ash uppercase">{ai.listTitle}</p>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {ai.list.map((x) => (
                <li key={x} className="flex items-baseline gap-3">
                  <span aria-hidden="true" className="size-1.5 shrink-0 translate-y-[-0.15em] rounded-full bg-bronze-light" />
                  {x}
                </li>
              ))}
            </ul>
            <Link href={`/${locale}/services/ai-data`} className={`${textLink} mt-8`}>{ai.listLink} <ArrowUpRight /></Link>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-graphite-2 p-6">
              <p className="max-w-xs font-display text-lg leading-snug font-bold">{ai.paperTitle}</p>
              <SplitButton href={`/${locale}/insights/${guideSlug}`} tone="outline-light">{ai.paperCta}</SplitButton>
            </div>
          </div>
          <Reveal className="flex min-w-0 flex-col rounded-3xl bg-graphite p-7 sm:p-10">
            <p className="text-sm font-semibold text-bronze-light">{ai.featureTag}</p>
            <p className="mt-8 flex items-end gap-4">
              <span className="wordmark font-display text-[clamp(72px,10vw,140px)] leading-none font-black tracking-tight" dir="ltr">
                {ai.featureStat.replace(/x$/, "")}<span className="text-bronze">x</span>
              </span>
              <span className="pb-2 text-lg font-semibold text-ash sm:pb-4">{ai.featureStatLabel}</span>
            </p>
            <h3 className="font-display mt-6 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">{ai.featureTitle}</h3>
            <p className="mt-5 text-lg leading-relaxed text-ash">{ai.featureBody}</p>
            <SplitButton href={`/${locale}/work`} className="mt-8 self-start">{ai.featureCta}</SplitButton>
            <div className="mt-auto border-t border-graphite-2 pt-6 max-lg:mt-10">
              <p className="font-mono text-xs tracking-[0.16em] text-ash uppercase">{ai.successTitle}</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {ai.success.map((s) => (
                  <li key={s.name} className="border-s-2 border-bronze ps-4">
                    <span className="block font-semibold text-bone"><bdi>{s.name}</bdi></span>
                    <span className="mt-1 block text-sm text-ash">{s.metric}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Partners */}
      <section className="px-6 py-14 sm:px-10 lg:py-20">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={h.partnersEyebrow} title={h.aiPartnersTitle} compact />
          <div className="mt-10"><Partners t={t} compact /></div>
        </div>
      </section>

      {/* Work: stories, results and clients */}
      <section className="bg-sand px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1328px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHead eyebrow={h.storiesEyebrow} title={h.storiesTitle} mark={h.storiesTitleMark} />
            <Link href={`/${locale}/work`} className={textLink}>{h.storiesAll} <ArrowUpRight /></Link>
          </div>
          <div className="mt-12"><Stories t={t} locale={locale} /></div>
          <div className="mt-12">
            <ClientWall title={h.clientsTitle} only={homeLogos} more={{ href: `/${locale}/work`, label: `${h.clientsAll} (+${moreClients})` }} />
          </div>
        </div>
      </section>

      {/* Evidence: numbers, certifications and awards */}
      <section id="evidence" className="scroll-mt-24 bg-night px-6 py-16 text-bone sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1328px]">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <SectionHead eyebrow={h.statsEyebrow} title={h.evidenceTitle} dark compact />
            <p className="flex items-end gap-4 lg:w-[26rem] lg:shrink-0">
              <span className="wordmark font-display text-7xl leading-none font-black tracking-tight sm:text-8xl" dir="ltr">
                {h.evidenceStat.value}<span className="text-bronze">{h.evidenceStat.suffix}</span>
              </span>
              <span className="min-w-0 flex-1 pb-2 text-lg leading-snug text-ash">{h.evidenceStat.label}</span>
            </p>
          </div>
          <p className="mt-14 font-mono text-xs tracking-[0.16em] text-ash uppercase">{h.certsTitle}</p>
          <div className="mt-6"><Certs items={h.certs} dark /></div>
          <p className="mt-14 font-mono text-xs tracking-[0.16em] text-ash uppercase">{h.awardsTitle}</p>
          <div className="mt-6"><AwardsRow items={h.awards} /></div>
        </div>
      </section>

      {/* FAQ (the closing ticket in the footer carries the enquiry) */}
      <section className="px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1328px]">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
            <SectionHead eyebrow={h.faqEyebrow} title={h.faqTitle} compact />
            <Faq items={h.faq.map((f, i) => ({ ...f, links: (faqServices[i] ?? []).map((slug) => ({ href: `/${locale}/services/${slug}`, label: t.serviceDetails[slug].name })) }))} relatedLabel={h.faqRelated} />
          </div>
        </div>
      </section>
    </>
  );
}
