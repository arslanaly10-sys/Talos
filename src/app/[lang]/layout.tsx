import type { Metadata } from "next";
import "../globals.css";
import { display, sans, mono, arabic, hand } from "@/lib/fonts";
import { getI18n, dirOf, locales } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { siteUrl } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieConsent } from "@/components/CookieConsent";

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  // Defaults for every page; each page adds its own canonical URL and alternates through pageMeta().
  const base = pageMeta(locale, "", undefined, t.meta.description);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.title, template: `%s — Talos` },
    description: t.meta.description,
    applicationName: "Talos",
    openGraph: { ...base.openGraph, title: t.meta.title, url: undefined },
    twitter: { ...base.twitter, title: t.meta.title },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { t, locale } = await getI18n();
  return (
    <html lang={locale} dir={dirOf(locale)} suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable} ${arabic.variable} ${hand.variable} antialiased`}>
      <head>
        {/* Marks that JavaScript runs, so scroll reveals never hide content when it doesn't. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');try{if(localStorage.getItem('talos-consent'))document.documentElement.classList.add('consent-set')}catch(e){}" }} />
      </head>
      <body className="min-h-screen font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white">
          {locale === "ar" ? "انتقل إلى المحتوى" : "Skip to content"}
        </a>
        <Header locale={locale} nav={t.nav} />
        <main id="main">{children}</main>
        <Footer locale={locale} t={t} />
        <CookieConsent t={t.cookieBanner} locale={locale} />
      </body>
    </html>
  );
}
