import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getI18n } from "@/lib/i18n";
import { services, type ServiceSlug } from "@/content/en";
import { Eyebrow, SectionHead } from "@/components/Section";
import { ServiceRows } from "@/components/Blocks";
import { Check, serviceIcon, ArrowUpRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { Scribble } from "@/components/Scribble";
import { Approach } from "@/components/Approach";

const isService = (s: string): s is ServiceSlug => (services as readonly string[]).includes(s);

export async function generateStaticParams() {
  return services.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { t } = await getI18n();
  if (!isService(slug)) return {};
  const d = t.serviceDetails[slug];
  return { title: d.name, description: d.intro };
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { slug } = await params;
  if (!isService(slug)) notFound();
  const { t, locale } = await getI18n();
  const d = t.serviceDetails[slug];
  const Icon = serviceIcon[slug];
  const related = services.filter((s) => s !== slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden px-6 pt-40 pb-20 sm:px-10 lg:pt-48 lg:pb-28">
        <div className="mx-auto grid max-w-[1328px] items-center gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow>
              <Link href={`/${locale}/services`} className="hover:text-ink">{t.servicesPage.eyebrow}</Link>
            </Eyebrow>
            <h1 className="font-display relative mt-6 inline-block text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-7xl lg:text-[88px]">
              {d.name}
              <Scribble variant="underline" className="absolute -bottom-4 start-0 h-5 w-full text-marker" />
            </h1>
            <p className="mt-10 text-2xl font-medium text-ink">{d.short}</p>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">{d.intro}</p>
            <Link href={`/${locale}/contact?service=${slug}`} className="mt-10 inline-flex h-14 items-center gap-3 rounded-full bg-ink ps-7 pe-2 font-semibold text-white hover:bg-bronze-deep">
              {t.nav.cta}
              <span className="flex size-10 items-center justify-center rounded-full bg-bronze"><ArrowUpRight /></span>
            </Link>
          </div>
          <div className="relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-line" />
            <div className="animate-bob flex size-[62%] items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#E8B07A,#B8732E_55%,#6E3F12)] text-[#FFF6EA] shadow-[0_40px_60px_-30px_rgba(110,63,18,0.7)]">
              <Icon size={110} strokeWidth={1.6} />
            </div>
            <Scribble variant="spark" className="absolute top-[6%] end-[8%] w-14 text-volt" />
            <Scribble variant="loop" className="absolute -bottom-[4%] start-[2%] w-32 text-volt" />
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 sm:px-10 lg:pb-32">
        <div className="mx-auto grid max-w-[1328px] gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHead eyebrow={t.servicesPage.capabilities} title={d.short} />
          <ul className="grid gap-3 sm:grid-cols-2">
            {d.capabilities.map((c, i) => (
              <Reveal as="li" key={c} delay={i * 50} className="flex items-start gap-3 rounded-2xl bg-white p-5 shadow-[0_1px_0_#E4E0D6]">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-bronze text-white"><Check size={15} /></span>
                <span className="font-medium">{c}</span>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="mx-auto mt-16 flex max-w-[1328px] flex-wrap gap-3">
          {d.outcomes.map((o) => (
            <span key={o} className="rounded-full border-2 border-ink px-5 py-2.5 font-semibold">{o}</span>
          ))}
        </div>
      </section>

      <Approach t={t} />

      <section className="px-6 py-24 sm:px-10 lg:py-32">
        <div className="mx-auto max-w-[1328px]">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{t.servicesPage.related}</h2>
          <div className="mt-10"><ServiceRows t={t} locale={locale} only={related} /></div>
        </div>
      </section>
    </>
  );
}
