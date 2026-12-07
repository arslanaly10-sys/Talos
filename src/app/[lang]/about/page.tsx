import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { getI18n } from "@/lib/i18n";
import { isPlaceholder } from "@/lib/placeholder";
import { PageHero, SectionHead, Eyebrow } from "@/components/Section";
import { Stats, Certs } from "@/components/Blocks";
import { Awards, ClientWall, Partners } from "@/components/Proof";
import { Reveal } from "@/components/Reveal";
import { Scribble } from "@/components/Scribble";
import { WhyTalos, Industries } from "@/components/Why";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  return pageMeta(locale, "/about", t.nav.about, t.aboutPage.who);
}

export default async function About() {
  const { t, locale } = await getI18n();
  const a = t.aboutPage;
  const h = t.home;
  const hubs = a.hubs.filter((x) => !isPlaceholder(x));
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} intro={a.intro} />
      <section className="px-6 pb-24 sm:px-10">
        <div className="mx-auto grid max-w-[1328px] items-center gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>{a.whoEyebrow}</Eyebrow>
            <p className="font-display mt-5 text-2xl leading-snug font-bold tracking-tight sm:text-3xl">{a.who}</p>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink-2">
              {a.story.map((p) => <Reveal as="p" key={p.slice(0, 20)}>{p}</Reveal>)}
            </div>
          </div>
          <div aria-hidden="true" className="relative flex items-center justify-center py-10" dir="ltr">
            <span className="wordmark font-display text-[clamp(100px,18vw,260px)] leading-none font-black tracking-[-0.05em] text-bronze">T</span>
            <Scribble variant="loop" className="absolute h-[90%] w-[80%] text-volt" />
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 sm:px-10 lg:pb-32">
        <div className="mx-auto max-w-[1328px]"><WhyTalos t={t} /></div>
      </section>

      <section className="bg-night px-6 py-24 text-bone sm:px-10 lg:py-32">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={h.statsEyebrow} title={h.statsTitle} dark />
          <div className="mt-14"><Stats t={t} /></div>
          <div className="mt-6"><Certs items={h.certs} dark /></div>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:py-32">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={a.howEyebrow} title={a.howTitle} intro={a.howIntro} />
          <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {a.how.map((w, i) => (
              <Reveal key={w.title} delay={i * 80} className="border-t-2 border-ink pt-7">
                <h3 className="font-display text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">{w.title}</h3>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-2">{w.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand px-6 py-24 sm:px-10 lg:py-32">
        <div className="mx-auto max-w-[1328px]"><Industries t={t} locale={locale} /></div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:py-32">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={h.partnersEyebrow} title={h.awardsTitle} />
          <div className="mt-14"><Awards items={h.awards} /></div>
        </div>
      </section>

      <section className="px-6 pb-24 sm:px-10 lg:pb-32">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={h.partnersEyebrow} title={h.aiPartnersTitle} intro={h.aiPartnersBody} />
          <div className="mt-14"><Partners t={t} /></div>
          <div className="mt-28"><ClientWall title={h.clientsTitle} moreLabel={h.clientsMore} /></div>
        </div>
      </section>

      <section className="px-6 pb-24 sm:px-10 lg:pb-32">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={a.valuesEyebrow} title={a.valuesTitle} />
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

      {hubs.length > 0 && (
        <section className="px-6 pb-24 sm:px-10 lg:pb-32">
          <div className="mx-auto max-w-[1328px]">
            <SectionHead eyebrow={a.hubsEyebrow} title={a.hubsTitle} />
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {hubs.map((x, i) => (
                <div key={x} className="rounded-3xl border-2 border-ink p-8">
                  <span className="font-mono text-sm text-muted" dir="ltr">0{i + 1}</span>
                  <p className="mt-6 text-xl font-semibold">{x}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
