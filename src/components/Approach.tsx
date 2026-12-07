import type { Dict } from "@/content/en";
import { SectionHead } from "./Section";
import { Reveal } from "./Reveal";

export function Approach({ t }: { t: Dict }) {
  const s = t.servicesPage;
  return (
    <section className="bg-night px-6 py-16 text-bone sm:px-10 lg:py-24">
      <div className="mx-auto max-w-[1328px]">
        <SectionHead eyebrow={s.approachEyebrow} title={s.approachTitle} dark />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-graphite-2 md:grid-cols-2 lg:grid-cols-4">
          {s.approach.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 80} className="bg-night p-8">
              <span className="wordmark font-display text-5xl font-black text-bronze" dir="ltr">0{i + 1}</span>
              <h3 className="mt-6 text-2xl font-semibold">{a.title}</h3>
              <p className="mt-3 text-ash">{a.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

