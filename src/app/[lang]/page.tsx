import Link from "next/link";
import { getI18n } from "@/lib/i18n";
import { Hero } from "@/components/Hero";
import { Marquee, ServiceRows, Stats, WorkGrid, LogoStrip, WhyGrid, Certs, Faq } from "@/components/Blocks";
import { SectionHead } from "@/components/Section";
import { ArrowUpRight } from "@/components/Icons";

export default async function Home() {
  const { t, locale } = await getI18n();
  const h = t.home;
  return (
    <>
      <Hero t={t} locale={locale} />
      <Marquee items={t.marquee} />

      <section id="services" className="scroll-mt-24 px-6 py-24 sm:px-10 lg:py-36">
        <div className="mx-auto max-w-[1328px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHead eyebrow={h.servicesEyebrow} title={h.servicesTitle} intro={h.servicesIntro} />
            <Link href={`/${locale}/services`} className="inline-flex shrink-0 items-center gap-2 self-start font-semibold underline decoration-bronze decoration-2 underline-offset-8 lg:self-auto">
              {h.allServices} <ArrowUpRight />
            </Link>
          </div>
          <div className="mt-16"><ServiceRows t={t} locale={locale} /></div>
        </div>
      </section>

      <section className="bg-night px-6 py-24 text-bone sm:px-10 lg:py-36">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={h.statsEyebrow} title={h.statsTitle} dark />
          <div className="mt-16"><Stats t={t} /></div>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:py-36">
        <div className="mx-auto max-w-[1328px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHead eyebrow={h.workEyebrow} title={h.workTitle} />
            <Link href={`/${locale}/work`} className="inline-flex shrink-0 items-center gap-2 self-start font-semibold underline decoration-bronze decoration-2 underline-offset-8 lg:self-auto">
              {h.workAll} <ArrowUpRight />
            </Link>
          </div>
          <div className="mt-16"><WorkGrid t={t} /></div>
          <div className="mt-28"><LogoStrip title={h.logosTitle} /></div>
        </div>
      </section>

      <section className="bg-night px-6 py-24 text-bone sm:px-10 lg:py-36">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={h.whyEyebrow} title={h.whyTitle} dark />
          <div className="mt-16"><WhyGrid items={h.why} /></div>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:py-36">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={h.certsEyebrow} title={h.certsTitle} />
          <div className="mt-16"><Certs items={h.certs} /></div>
        </div>
      </section>

      <section className="px-6 pb-24 sm:px-10 lg:pb-36">
        <div className="mx-auto grid max-w-[1328px] gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHead eyebrow={h.faqEyebrow} title={h.faqTitle} />
          <Faq items={h.faq} />
        </div>
      </section>
    </>
  );
}
