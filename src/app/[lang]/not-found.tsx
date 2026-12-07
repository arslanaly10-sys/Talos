import Link from "next/link";
import { getI18n } from "@/lib/i18n";

export default async function NotFound() {
  const { t, locale } = await getI18n();
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-32 text-center">
      <p className="wordmark font-display text-[clamp(100px,20vw,240px)] leading-none font-black tracking-[-0.05em] text-bronze" dir="ltr">404</p>
      <h1 className="mt-6 text-2xl font-semibold sm:text-3xl">{t.notFound.title}</h1>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        <Link href={`/${locale}`} className="rounded-full bg-ink px-6 py-3 font-semibold text-white hover:bg-bronze-deep">{t.notFound.back}</Link>
        {([["services", t.nav.services], ["work", t.nav.work], ["contact", t.nav.contact]] as const).map(([p, label]) => (
          <Link key={p} href={`/${locale}/${p}`} className="font-medium underline decoration-line decoration-2 underline-offset-4 hover:decoration-bronze">{label}</Link>
        ))}
      </div>
    </section>
  );
}
