import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getI18n } from "@/lib/i18n";
import { PageHero } from "@/components/Section";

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
  return isDoc(doc) ? { title: await titleFor(doc), robots: { index: false } } : {};
}

export default async function Legal({ params }: PageProps<"/[lang]/legal/[doc]">) {
  const { doc } = await params;
  if (!isDoc(doc)) notFound();
  const { t } = await getI18n();
  return (
    <>
      <PageHero eyebrow={t.footer.legal} title={await titleFor(doc)} />
      <section className="px-6 pb-28 sm:px-10">
        <div className="mx-auto max-w-[1328px] rounded-3xl border-2 border-dashed border-line p-10 font-mono text-muted">
          [Policy text to be provided by your legal team]
        </div>
      </section>
    </>
  );
}
