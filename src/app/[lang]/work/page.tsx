import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n";
import { PageHero } from "@/components/Section";
import { WorkGrid, LogoStrip } from "@/components/Blocks";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.nav.work, description: t.workPage.intro };
}

export default async function Work() {
  const { t } = await getI18n();
  const w = t.workPage;
  return (
    <>
      <PageHero eyebrow={w.eyebrow} title={w.title} intro={w.intro} />
      <section className="px-6 pb-28 sm:px-10">
        <div className="mx-auto max-w-[1328px]">
          <WorkGrid t={t} />
          <div className="mt-28"><LogoStrip title={t.home.logosTitle} placeholder={t.workPage.logoPlaceholder} /></div>
        </div>
      </section>
    </>
  );
}
