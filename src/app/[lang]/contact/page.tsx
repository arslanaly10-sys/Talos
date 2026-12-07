import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { getI18n } from "@/lib/i18n";
import { services } from "@/content/en";
import { PageHero } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { isPlaceholder } from "@/lib/placeholder";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  return pageMeta(locale, "/contact", t.nav.contact, t.contactPage.intro);
}

export default async function Contact() {
  const { t, locale } = await getI18n();
  const c = t.contactPage;
  const ci = t.contactInfo;
  const email = isPlaceholder(ci.email) ? null : ci.email;
  const phone = isPlaceholder(ci.phone) ? null : ci.phone;
  const offices = ci.offices.filter((o) => !isPlaceholder(o));
  const hasContact = Boolean(email || phone || offices.length);
  const list = services.map((slug) => ({ slug, name: t.serviceDetails[slug].name }));
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
      <section data-page="contact" className="px-6 pb-20 sm:px-10">
        <div className="mx-auto grid max-w-[1328px] gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <ContactForm f={c.form} services={list} locale={locale} />
          <aside className="flex flex-col gap-6 rounded-3xl bg-night p-8 text-bone sm:p-10">
            {hasContact && (
              <div className="flex flex-col gap-4 border-b border-graphite-2 pb-8">
                <h2 className="font-mono text-xs tracking-[0.16em] text-ash uppercase">{c.details}</h2>
                {email && <a href={`mailto:${email}`} className="text-2xl font-semibold break-words hover:text-bronze-light" dir="ltr">{email}</a>}
                {phone && <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="text-xl hover:text-bronze-light" dir="ltr">{phone}</a>}
                {offices.length > 0 && <ul className="space-y-2 text-ash">{offices.map((o) => <li key={o}>{o}</li>)}</ul>}
              </div>
            )}
            <h2 className="font-mono text-xs tracking-[0.16em] text-ash uppercase">{c.nextTitle}</h2>
            <ol className="flex flex-col gap-5">
              {c.nextSteps.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-bronze font-mono text-sm text-bronze-light">{i + 1}</span>
                  <span className="pt-1 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </>
  );
}
