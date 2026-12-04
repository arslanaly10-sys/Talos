import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n";
import { PageHero, SectionHead } from "@/components/Section";
import { Stats } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { Scribble } from "@/components/Scribble";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.nav.about, description: t.aboutPage.story[0] };
}

export default async function About() {
  const { t } = await getI18n();
  const a = t.aboutPage;
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} />
      <section className="px-6 pb-24 sm:px-10">
        <div className="mx-auto grid max-w-[1328px] items-center gap-14 lg:grid-cols-2">
          <div className="space-y-6 text-xl leading-relaxed text-ink-2">
            {a.story.map((p) => <Reveal as="p" key={p.slice(0, 20)}>{p}</Reveal>)}
          </div>
          <div className="relative flex items-center justify-center py-10" dir="ltr">
            <span className="wordmark font-display text-[clamp(100px,18vw,260px)] leading-none font-black tracking-[-0.05em] text-bronze">T</span>
            <Scribble variant="loop" className="absolute h-[90%] w-[80%] text-volt" />
            <Scribble variant="spark" className="absolute top-4 right-[18%] w-14 text-marker" />
          </div>
        </div>
      </section>
      <section className="bg-night px-6 py-24 text-bone sm:px-10 lg:py-32">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={t.home.statsEyebrow} title={t.home.statsTitle} dark />
          <div className="mt-14"><Stats t={t} /></div>
        </div>
      </section>
      <section className="px-6 py-24 sm:px-10 lg:py-32">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={a.valuesEyebrow} title={t.home.whyTitle} />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80} className="rounded-3xl bg-white p-8 shadow-[0_1px_0_#E4E0D6]">
                <h3 className="font-display text-3xl font-extrabold tracking-tight">{v.title}</h3>
                <p className="mt-4 text-ink-2">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="px-6 pb-24 sm:px-10 lg:pb-32">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={a.hubsEyebrow} title={a.hubsTitle} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {a.hubs.map((h, i) => (
              <div key={h} className="rounded-3xl border-2 border-ink p-8">
                <span className="font-mono text-sm text-muted">0{i + 1}</span>
                <p className="mt-6 text-xl font-semibold">{h}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
