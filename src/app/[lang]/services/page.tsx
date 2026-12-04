import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n";
import { PageHero, SectionHead } from "@/components/Section";
import { ServiceRows } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { Approach } from "@/components/Approach";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.nav.services, description: t.servicesPage.intro };
}

export default async function ServicesPage() {
  const { t, locale } = await getI18n();
  const s = t.servicesPage;
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
      <section className="px-6 pb-24 sm:px-10">
        <div className="mx-auto max-w-[1328px]"><ServiceRows t={t} locale={locale} /></div>
      </section>
      <Approach t={t} />
      <section className="px-6 py-24 sm:px-10 lg:py-32">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={s.engagementEyebrow} title={s.engagementTitle} />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {s.engagement.map((e, i) => (
              <Reveal key={e.title} delay={i * 80} className="rounded-3xl bg-white p-8 shadow-[0_1px_0_#E4E0D6]">
                <h3 className="text-xl font-semibold">{e.title}</h3>
                <p className="mt-3 text-ink-2">{e.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
