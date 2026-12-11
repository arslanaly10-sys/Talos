import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { getI18n } from "@/lib/i18n";
import { guideSlug } from "@/content/en";
import { Eyebrow, SectionHead } from "@/components/Section";
import { Stories } from "@/components/Proof";
import { HeroVisual } from "@/components/HeroVisual";
import { ArrowUpRight, Check, Shield, Plus } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SplitButton } from "@/components/SplitButton";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  return pageMeta(locale, "/ai-agents", t.aiAgents.metaTitle, t.aiAgents.metaDescription);
}

/** Offer landing page: the AI agents pilot for regulated companies. Target of ads and outbound email. */
export default async function AiAgentsPage() {
  const { t, locale } = await getI18n();
  const a = t.aiAgents;
  const contact = `/${locale}/contact?service=ai-data&topic=ai-agents`;

  return (
    <>
      <section className="relative overflow-hidden px-6 pt-32 pb-14 sm:px-10 lg:pt-40 lg:pb-20">
        <div className="mx-auto grid max-w-[1328px] items-center gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow>{a.eyebrow}</Eyebrow>
            <h1 className="font-display mt-6 text-5xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-7xl lg:text-[80px]">{a.title}</h1>
            <p className="mt-10 max-w-2xl text-xl leading-relaxed text-ink-2 sm:text-2xl">{a.intro}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <SplitButton href={contact} size="lg">{a.cta}</SplitButton>
              <Link href={`/${locale}/insights/${guideSlug}`} className="inline-flex items-center gap-2 py-2.5 font-semibold underline decoration-bronze decoration-2 underline-offset-8 hover:decoration-ink">
                {a.guideCta} <ArrowUpRight />
              </Link>
            </div>
          </div>
          <div className="relative isolate mx-auto w-full max-w-[460px] overflow-hidden rounded-[32px] bg-night p-6 shadow-[0_40px_80px_-40px_rgba(15,17,21,0.6)]">
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_60%_35%,rgba(184,115,46,0.25),transparent_65%)]" />
            <HeroVisual>
              <div className="absolute bottom-[6%] start-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-white/10 bg-graphite/90 px-4 py-2.5 text-sm font-medium whitespace-nowrap text-bone backdrop-blur-md rtl:translate-x-1/2">
                <span className="text-bronze-light"><Shield size={18} /></span>
                <span dir="ltr">{a.chip}</span>
              </div>
            </HeroVisual>
          </div>
        </div>
      </section>

      <section className="px-6 pb-16 sm:px-10 lg:pb-24">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={a.useEyebrow} title={a.useTitle} intro={a.useIntro} />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {a.uses.map((u, i) => (
              <Reveal as="li" key={u.name} delay={i * 60} className="rounded-3xl bg-white p-7 shadow-[0_1px_0_#E4E0D6]">
                <span className="font-mono text-sm text-bronze-deep" dir="ltr">0{i + 1}</span>
                <h3 className="mt-6 font-display text-xl font-bold tracking-tight">{u.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-2">{u.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-night px-6 py-16 text-bone sm:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1328px] gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHead dark eyebrow={a.safeEyebrow} title={a.safeTitle} className="lg:sticky lg:top-28 lg:self-start" />
          <ul className="grid gap-3">
            {a.safe.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 50} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-graphite p-6">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-bronze text-night"><Check size={15} /></span>
                <span>
                  <span className="block font-semibold text-white">{s.name}</span>
                  <span className="mt-1 block leading-relaxed text-ash">{s.body}</span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={a.stepsEyebrow} title={a.stepsTitle} />
          <ol className="mt-12 grid gap-4 lg:grid-cols-3">
            {a.steps.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 80} className={`flex flex-col rounded-3xl p-8 ${i === 1 ? "bg-ink text-bone" : "bg-sand"}`}>
                <span className={`font-mono text-sm ${i === 1 ? "text-bronze-light" : "text-bronze-deep"}`}>{s.when}</span>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight">{s.name}</h3>
                <p className={`mt-3 leading-relaxed ${i === 1 ? "text-ash" : "text-ink-2"}`}>{s.body}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl text-ink-2">{a.stepsNote}</p>
          <SplitButton href={contact} size="lg" className="mt-8">{a.cta}</SplitButton>
        </div>
      </section>

      <section className="bg-sand px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={a.proofEyebrow} title={a.proofTitle} />
          <div className="mt-12"><Stories t={t} locale={locale} /></div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[960px]">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{a.faqTitle}</h2>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {a.faqs.map((f) => (
              <details key={f.q} className="group py-2">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="shrink-0 text-bronze-deep transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="pb-5 leading-relaxed text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
