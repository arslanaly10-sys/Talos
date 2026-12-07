import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getI18n } from "@/lib/i18n";
import { PageHero } from "@/components/Section";
import { SplitButton } from "@/components/SplitButton";
import { pageMeta } from "@/lib/meta";

const docs = ["privacy", "terms", "cookies"] as const;
type Doc = (typeof docs)[number];
const isDoc = (d: string): d is Doc => (docs as readonly string[]).includes(d);

export async function generateStaticParams() {
  return docs.map((doc) => ({ doc }));
}

async function titleFor(doc: Doc) {
  const { t } = await getI18n();
  return { privacy: t.footer.privacy, terms: t.footer.terms, cookies: t.footer.cookies }[doc];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/legal/[doc]">): Promise<Metadata> {
  const { doc } = await params;
  if (!isDoc(doc)) return {};
  const { t, locale } = await getI18n();
  return pageMeta(locale, `/legal/${doc}`, await titleFor(doc), t.legal[doc].intro);
}

export default async function Legal({ params }: PageProps<"/[lang]/legal/[doc]">) {
  const { doc } = await params;
  if (!isDoc(doc)) notFound();
  const { t, locale } = await getI18n();
  const d = t.legal[doc];
  return (
    <>
      <PageHero eyebrow={t.footer.legal} title={await titleFor(doc)} intro={d.intro}>
        <p className="mt-6 font-mono text-xs tracking-[0.14em] text-muted uppercase">{t.legal.updated}</p>
      </PageHero>
      <section className="px-6 pb-20 sm:px-10">
        <div className="mx-auto max-w-[1328px]">
          <div className="max-w-3xl">
            {d.sections.map((s, i) => (
              <section key={s.h} className="border-t border-line py-10">
                <h2 className="font-display flex gap-4 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">
                  <span aria-hidden="true" className="font-mono text-base font-normal text-bronze-deep" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                  {s.h}
                </h2>
                <div className="mt-5 flex flex-col gap-4 text-lg leading-relaxed text-ink-2">
                  {s.p.map((x) => <p key={x}>{x}</p>)}
                </div>
              </section>
            ))}
            <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-sand p-7 sm:p-8">
              <p className="text-lg font-semibold">{t.legal.contactLine}</p>
              <SplitButton href={`/${locale}/contact`} tone="ink">{t.legal.contactCta}</SplitButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
