import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n";
import { services } from "@/content/en";
import { PageHero } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.nav.contact, description: t.contactPage.intro };
}

export default async function Contact() {
  const { t, locale } = await getI18n();
  const c = t.contactPage;
  const list = services.map((slug) => ({ slug, name: t.serviceDetails[slug].name }));
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
      <section className="px-6 pb-28 sm:px-10">
        <div className="mx-auto grid max-w-[1328px] gap-10 lg:grid-cols-[1.6fr_1fr]">
          <ContactForm f={c.form} services={list} locale={locale} />
          <aside className="flex flex-col gap-6 rounded-3xl bg-night p-8 text-bone sm:p-10">
            <h2 className="font-mono text-xs tracking-[0.16em] text-ash uppercase">{c.details}</h2>
            <p className="text-2xl font-semibold">{t.contactInfo.email}</p>
            <p className="text-xl" dir="ltr">{t.contactInfo.phone}</p>
            <ul className="space-y-2 text-ash">{t.contactInfo.offices.map((o) => <li key={o}>{o}</li>)}</ul>
          </aside>
        </div>
      </section>
    </>
  );
}
