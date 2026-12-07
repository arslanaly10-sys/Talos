import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { getI18n } from "@/lib/i18n";
import { services } from "@/content/en";
import { PageHero } from "@/components/Section";
import { Approach } from "@/components/Approach";
import { TechStack } from "@/components/Why";
import { SplitButton } from "@/components/SplitButton";
import { ArrowUpRight, serviceIcon, Shield } from "@/components/Icons";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  return pageMeta(locale, "/services", t.nav.services, t.servicesPage.intro);
}

export default async function ServicesPage() {
  const { t, locale } = await getI18n();
  const s = t.servicesPage;
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} intro={s.intro}>
        <SplitButton href={`/${locale}/contact`} size="lg" className="mt-10">{t.nav.cta}</SplitButton>
        <nav aria-label={s.eyebrow} className="mt-12">
          <ul className="flex flex-wrap gap-2.5">
            {services.map((slug) => (
              <li key={slug}>
                <a href={`#${slug}`} className="block rounded-full border-2 border-ink px-4 py-2 text-sm font-semibold transition-colors hover:bg-ink hover:text-white">
                  {t.serviceDetails[slug].name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="px-6 pb-16 sm:px-10 lg:pb-20">
        <div className="mx-auto max-w-[1328px] divide-y divide-line border-t border-line">
          {services.map((slug, i) => {
            const d = t.serviceDetails[slug];
            const Icon = serviceIcon[slug];
            return (
              <section key={slug} id={slug} aria-labelledby={`${slug}-title`} className="grid scroll-mt-28 gap-10 py-12 lg:grid-cols-[1fr_1.7fr] lg:gap-16 lg:py-14">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <div className="flex items-center gap-4">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-sand text-bronze"><Icon size={26} /></span>
                    <span className="font-mono text-sm text-muted" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h2 id={`${slug}-title`} className="font-display mt-6 text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">{d.name}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-ink-2">{d.short}</p>
                  <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-bronze-deep">
                    <Shield size={16} className="shrink-0" />{d.security}
                  </p>
                  <Link href={`/${locale}/services/${slug}`} className="mt-7 inline-flex items-center gap-2 font-semibold underline decoration-bronze decoration-2 underline-offset-8">
                    {s.goTo} {d.name} <ArrowUpRight />
                  </Link>
                </div>
                <div className="lg:pt-2">
                  <ul className="grid gap-x-10 sm:grid-cols-2">
                    {d.items.slice(0, 8).map((it) => (
                      <li key={it.name} className="flex items-start gap-3 border-b border-line py-3.5 text-lg">
                        <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-bronze" />
                        {it.name}
                      </li>
                    ))}
                  </ul>
                  {d.items.length > 8 && (
                    <p className="mt-5 text-sm text-muted">
                      <Link href={`/${locale}/services/${slug}`} className="underline decoration-line decoration-2 underline-offset-4 hover:decoration-bronze hover:text-ink">
                        +{d.items.length - 8} {s.moreItems}
                      </Link>
                    </p>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>
      <Approach t={t} />
      <section className="bg-sand px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1328px]"><TechStack t={t} /></div>
      </section>
    </>
  );
}
