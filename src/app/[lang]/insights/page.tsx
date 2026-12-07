import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { getI18n } from "@/lib/i18n";
import { PageHero } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { SplitButton } from "@/components/SplitButton";
import { guideSlug } from "@/content/en";
import { HeroVisual } from "@/components/HeroVisual";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  return pageMeta(locale, "/insights", t.nav.insights, t.insightsPage.intro);
}

export default async function Insights() {
  const { t, locale } = await getI18n();
  const p = t.insightsPage;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <section className="px-6 pb-16 sm:px-10">
        <div className="mx-auto grid max-w-[1328px] gap-6 lg:grid-cols-[1.5fr_1fr]">
          {p.resources.map((r, i) => {
            const href = r.topic === "guide" ? `/${locale}/insights/${guideSlug}` : `/${locale}/contact?service=ai-data&topic=${r.topic}`;
            return (
              <Reveal key={r.title} delay={i * 80} className={`relative isolate flex min-w-0 overflow-hidden rounded-3xl text-bone ${i ? "bg-graphite" : "bg-night"}`}>
                {i === 0 && <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_40%,rgba(184,115,46,0.22),transparent_60%)]" />}
                <div className="flex w-full flex-col gap-8 p-7 sm:p-10 md:flex-row md:items-center">
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-12 self-stretch">
                    <div>
                      <span className="rounded-full border border-white/12 px-3 py-1 font-mono text-xs text-ash">{r.kind}</span>
                      <h2 className="font-display mt-6 text-2xl leading-tight font-extrabold tracking-tight text-white sm:text-3xl">{r.title}</h2>
                    </div>
                    <SplitButton href={href} tone={i === 0 ? "bronze" : "outline-light"} className="self-start">{r.cta}</SplitButton>
                  </div>
                  {i === 0 && <div className="w-full max-w-[280px] shrink-0 max-md:mx-auto"><HeroVisual /></div>}
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
      <section className="px-6 pb-28 sm:px-10">
        <div className="mx-auto max-w-[1328px]">
          <h2 className="text-lg font-semibold">{p.nextTitle}</h2>
          <ul className="mt-4 border-t border-line">
            {p.topics.map((a) => (
              <li key={a.title} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-line py-5">
                <span className="w-24 shrink-0 text-sm font-semibold text-bronze-deep">{a.tag}</span>
                <span className="flex-1 text-lg text-ink-2">{a.title}</span>
                <span className="font-mono text-xs tracking-[0.14em] text-muted uppercase">{p.soon}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
