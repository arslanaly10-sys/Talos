import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { getI18n } from "@/lib/i18n";
import { PageHero, SectionHead } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { SplitButton } from "@/components/SplitButton";
import { isPlaceholder } from "@/lib/placeholder";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  return pageMeta(locale, "/careers", t.nav.careers, t.careersPage.intro);
}

export default async function Careers() {
  const { t, locale } = await getI18n();
  const c = t.careersPage;
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
      <section className="bg-night px-6 py-24 text-bone sm:px-10 lg:py-32">
        <div className="mx-auto max-w-[1328px]">
          <SectionHead eyebrow={c.perksEyebrow} title={c.perksTitle} dark />
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-graphite-2 md:grid-cols-2 lg:grid-cols-4">
            {c.perks.map((p, i) => (
              <Reveal key={p.title} delay={i * 80} className="bg-night p-8">
                <span className="font-mono text-sm text-bronze-light">0{i + 1}</span>
                <h3 className="mt-6 text-2xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-ash">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="px-6 py-24 sm:px-10 lg:py-32">
        <div className="mx-auto max-w-[1328px]">
          <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{c.rolesTitle}</h2>
          <div className="mt-10 flex flex-col items-start gap-6 rounded-3xl border-2 border-dashed border-line p-8 text-lg text-ink-2 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl">
              {c.rolesEmpty}
              {!isPlaceholder(c.careersEmail) && <> <a href={`mailto:${c.careersEmail}`} className="font-semibold text-ink underline decoration-bronze underline-offset-4">{c.careersEmail}</a></>}
            </p>
            <SplitButton href={`/${locale}/contact`}>{c.rolesCta}</SplitButton>
          </div>
        </div>
      </section>
    </>
  );
}
