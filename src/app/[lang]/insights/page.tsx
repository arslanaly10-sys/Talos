import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { getI18n } from "@/lib/i18n";
import { PageHero } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { SplitButton } from "@/components/SplitButton";
import { guideSlug } from "@/content/en";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  return pageMeta(locale, "/insights", t.nav.insights, t.insightsPage.intro);
}

const tints = ["bg-volt text-white", "bg-bronze-deep text-white", "bg-ink text-bone"];

export default async function Insights() {
  const { t, locale } = await getI18n();
  const p = t.insightsPage;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <section className="px-6 pb-16 sm:px-10">
        <div className="mx-auto grid max-w-[1328px] gap-6 md:grid-cols-2">
          {p.resources.map((r, i) => (
            <Reveal key={r.title} delay={i * 80} className={`flex min-w-0 flex-col justify-between gap-12 rounded-3xl p-7 sm:p-10 ${i ? "bg-volt text-white" : "bg-ink text-bone"}`}>
              <div>
                <span className="rounded-full bg-black/25 px-3 py-1 font-mono text-xs">{r.kind}</span>
                <h2 className="font-display mt-6 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">{r.title}</h2>
              </div>
              <SplitButton href={r.topic === "guide" ? `/${locale}/insights/${guideSlug}` : `/${locale}/contact?service=ai-data&topic=${r.topic}`} tone="outline-light" className="self-start">{r.cta}</SplitButton>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="px-6 pb-28 sm:px-10">
        <div className="mx-auto grid max-w-[1328px] gap-6 md:grid-cols-3">
          {p.topics.map((a, i) => (
            <Reveal key={a.title} delay={i * 80}>
              <article className="flex h-full flex-col rounded-3xl bg-white p-3 shadow-[0_1px_0_#E4E0D6]">
                <div className={`flex aspect-[4/3] items-end rounded-2xl p-6 ${tints[i % 3]}`}>
                  <span className="rounded-full bg-black/25 px-3 py-1 font-mono text-xs">{a.tag}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-semibold">{a.title}</h3>
                  <span className="mt-auto pt-6 font-mono text-xs tracking-[0.14em] text-muted uppercase">{p.soon}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
