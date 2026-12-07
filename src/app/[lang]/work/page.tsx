import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { getI18n } from "@/lib/i18n";
import { PageHero, SectionHead } from "@/components/Section";
import { Stories, ResultsTable, CaseList, ClientWall } from "@/components/Proof";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  return pageMeta(locale, "/work", t.nav.work, t.workPage.intro);
}

export default async function Work() {
  const { t, locale } = await getI18n();
  const w = t.workPage;
  return (
    <>
      <PageHero eyebrow={w.eyebrow} title={w.title} intro={w.intro} />
      <section className="px-6 pb-16 sm:px-10 lg:pb-20">
        <div className="mx-auto max-w-[1328px]">
          <h2 className="sr-only">{t.home.storiesEyebrow}</h2>
          <Stories t={t} locale={locale} />
        </div>
      </section>
      <section className="bg-sand px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={t.home.resultsEyebrow} title={w.resultsTitle} />
          <div className="mt-14"><ResultsTable t={t} locale={locale} /></div>
        </div>
      </section>
      <section className="px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={w.caseStudy} title={w.caseStudiesTitle} />
          <div className="mt-12"><CaseList t={t} locale={locale} /></div>
          <div className="mt-16"><ClientWall title={w.clientsTitle} moreLabel={t.home.clientsMore} /></div>
        </div>
      </section>
    </>
  );
}
