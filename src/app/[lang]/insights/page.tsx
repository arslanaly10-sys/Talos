import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n";
import { PageHero } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.nav.insights, description: t.insightsPage.intro };
}

const tints = ["bg-volt text-white", "bg-bronze text-white", "bg-ink text-bone"];

export default async function Insights() {
  const { t } = await getI18n();
  const p = t.insightsPage;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <section className="px-6 pb-28 sm:px-10">
        <div className="mx-auto grid max-w-[1328px] gap-6 md:grid-cols-3">
          {p.topics.map((a, i) => (
            <Reveal key={a.title} delay={i * 80}>
              <article className="flex h-full flex-col rounded-3xl bg-white p-3 shadow-[0_1px_0_#E4E0D6]">
                <div className={`flex aspect-[4/3] items-end rounded-2xl p-6 ${tints[i % 3]}`}>
                  <span className="rounded-full bg-white/20 px-3 py-1 font-mono text-xs">{a.tag}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-xl font-semibold">{a.title}</h2>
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
