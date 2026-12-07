import type { Metadata } from "next";
import "./globals.css";
import { display, sans, arabic } from "@/lib/fonts";
import { LogoMark } from "@/components/Logo";
import en from "@/content/en";
import ar from "@/content/ar";

export const metadata: Metadata = { title: "404 — Talos", robots: { index: false } };

/*
 * Any URL that matches no route (outside the [lang] layouts). Bilingual, because the
 * locale is unknown here. Plain links (not next/link): this page sits outside the app's layouts.
 */
export default function GlobalNotFound() {
  const links = (t: typeof en, l: "en" | "ar") => [
    { href: `/${l}`, label: t.notFound.back },
    { href: `/${l}/services`, label: t.nav.services },
    { href: `/${l}/work`, label: t.nav.work },
    { href: `/${l}/contact`, label: t.nav.contact },
  ];
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${arabic.variable} antialiased`}>
      <body className="min-h-screen bg-night font-sans text-bone">
        <main className="relative isolate flex min-h-screen bg-night flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_30%,rgba(184,115,46,0.22),transparent_60%)]" />
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- outside the app layouts, a full page load is intended */}
          <a href="/en" aria-label="Talos"><LogoMark dark /></a>
          <p className="wordmark mt-10 font-display text-[clamp(96px,18vw,220px)] leading-none font-black tracking-[-0.05em] text-bronze" dir="ltr">404</p>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 sm:gap-16">
            {([[en, "en"], [ar, "ar"]] as const).map(([t, l]) => (
              <div key={l} lang={l} dir={l === "ar" ? "rtl" : "ltr"}>
                <h1 className="text-xl font-semibold text-white sm:text-2xl">{t.notFound.title}</h1>
                <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-ash">
                  {links(t, l).map((k) => (
                    <li key={k.href}><a href={k.href} className="underline decoration-graphite-2 decoration-2 underline-offset-4 hover:text-bone hover:decoration-bronze-light">{k.label}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </main>
      </body>
    </html>
  );
}
