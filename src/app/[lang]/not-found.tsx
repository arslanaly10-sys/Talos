import Link from "next/link";
import { getI18n } from "@/lib/i18n";

export default async function NotFound() {
  const { t, locale } = await getI18n();
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-32 text-center">
      <p className="wordmark font-display text-[clamp(100px,20vw,240px)] leading-none font-black tracking-[-0.05em] text-bronze" dir="ltr">404</p>
      <h1 className="mt-6 text-2xl font-semibold sm:text-3xl">{t.notFound.title}</h1>
      <Link href={`/${locale}`} className="mt-8 rounded-full bg-ink px-6 py-3 font-semibold text-white">{t.notFound.back}</Link>
    </section>
  );
}
