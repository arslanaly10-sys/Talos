import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { getI18n } from "@/lib/i18n";
import { Eyebrow } from "@/components/Section";
import { SplitButton } from "@/components/SplitButton";
import { Check, Shield } from "@/components/Icons";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  return pageMeta(locale, "/insights/c-suite-guide-ai-2026", t.guide.title, t.guide.subtitle);
}

/** The C-Suite AI guide: a readable page that also prints cleanly to the PDF offered for download. */
export default async function Guide() {
  const { t, locale } = await getI18n();
  const g = t.guide;
  const n = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <article className="px-6 pt-32 pb-20 sm:px-10 lg:pt-40 print:px-0 print:pt-0 print:pb-0">
      <div className="mx-auto max-w-[1100px]">
        {/* Cover */}
        <header className="border-b border-line pb-14 print:break-after-page print:border-0">
          <Eyebrow>{g.eyebrow}</Eyebrow>
          <h1 className="font-display mt-6 max-w-4xl text-5xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-7xl print:text-[44px]">{g.title}</h1>
          <p className="font-display mt-8 max-w-3xl text-2xl leading-snug font-bold tracking-tight text-bronze-deep sm:text-3xl print:mt-5 print:text-xl">{g.subtitle}</p>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-2 print:mt-5 print:text-base">{g.intro}</p>
          <div className="mt-10 flex flex-wrap gap-3 print:hidden">
            <SplitButton href={`/guides/talos-c-suite-guide-ai-2026-${locale}.pdf`} icon="down" download>{g.download}</SplitButton>
            <SplitButton href={`/${locale}/contact?service=ai-data`} tone="outline">{g.talos.cta}</SplitButton>
          </div>
          <nav aria-labelledby="guide-contents" className="mt-14 print:mt-8">
            <h2 id="guide-contents" className="font-mono text-xs tracking-[0.16em] text-muted uppercase">{g.contents}</h2>
            <ol className="mt-5 grid gap-x-10 sm:grid-cols-2">
              {[...g.sections.map((s) => s.title), g.plan.title, g.checklist.title, g.talos.title].map((title, i) => (
                <li key={title} className="flex gap-4 border-b border-line py-3">
                  <span aria-hidden="true" className="font-mono text-sm text-muted" dir="ltr">{n(i)}</span>
                  <a href={`#part-${i + 1}`} className="font-semibold hover:text-bronze-deep">{title}</a>
                </li>
              ))}
            </ol>
          </nav>
        </header>

        {/* Principles */}
        {g.sections.map((s, i) => (
          <section key={s.title} id={`part-${i + 1}`} className="grid scroll-mt-28 gap-6 border-b border-line py-14 lg:grid-cols-[120px_1fr] print:grid-cols-[64px_1fr] print:py-9 print:break-inside-avoid">
            <span aria-hidden="true" className="wordmark font-display text-5xl leading-none font-black text-bronze print:text-3xl" dir="ltr">{n(i)}</span>
            <div>
              <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl print:text-[28px]">{s.title}</h2>
              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-2">{s.body}</p>
              <ul className="mt-6 flex max-w-3xl flex-col gap-3">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 leading-relaxed">
                    <Check size={18} className="mt-1 shrink-0 text-bronze-deep" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        {/* 90-day plan */}
        <section id={`part-${g.sections.length + 1}`} className="scroll-mt-28 border-b border-line py-14 print:break-inside-avoid">
          <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl print:text-[28px]">{g.plan.title}</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3 print:grid-cols-3">
            {g.plan.steps.map((s) => (
              <li key={s.title} className="flex flex-col gap-3 rounded-3xl bg-white p-7 shadow-[0_1px_0_#E4E0D6] print:border print:border-line print:shadow-none">
                <span className="font-mono text-xs tracking-[0.16em] text-bronze-deep uppercase">{s.when}</span>
                <h3 className="font-display text-xl font-extrabold tracking-tight">{s.title}</h3>
                <p className="leading-relaxed text-ink-2">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Partner checklist */}
        <section id={`part-${g.sections.length + 2}`} className="scroll-mt-28 border-b border-line py-14 print:break-inside-avoid">
          <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl print:text-[28px]">{g.checklist.title}</h2>
          <ol className="mt-8 grid gap-x-10 md:grid-cols-2 print:grid-cols-2">
            {g.checklist.items.map((q, i) => (
              <li key={q} className="flex gap-4 border-b border-line py-4">
                <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-md border-2 border-ink font-mono text-xs" dir="ltr">{i + 1}</span>
                <span className="leading-relaxed">{q}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* How Talos helps: facts only */}
        <section id={`part-${g.sections.length + 3}`} className="mt-14 scroll-mt-28 rounded-3xl bg-night p-8 text-bone sm:p-12 print:break-inside-avoid">
          <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl print:text-[28px]">{g.talos.title}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ash">{g.talos.body}</p>
          <ul className="mt-8 grid gap-x-10 gap-y-4 md:grid-cols-2 print:grid-cols-2">
            {g.talos.facts.map((f) => (
              <li key={f} className="flex gap-3">
                <Shield size={18} className="mt-0.5 shrink-0 text-bronze-light" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 print:hidden">
            <SplitButton href={`/${locale}/contact?service=ai-data`} tone="bronze">{g.talos.cta}</SplitButton>
          </div>
        </section>
      </div>
    </article>
  );
}
