import type { Metadata } from "next";
import type { Locale } from "./i18n";

/**
 * Per-page metadata: title, description, canonical URL, hreflang alternates and
 * the social card in the page's language. `path` is the route after the locale ("" for home).
 */
export function pageMeta(locale: Locale, path: string, title: string | undefined, description: string): Metadata {
  const image = { url: `/og/og-${locale}.png`, width: 1200, height: 630, alt: locale === "ar" ? "تالوس: ذكاء اصطناعي وسحابة وبرمجيات، مصمّمة لتحمي." : "Talos: AI, cloud and software, engineered to protect." };
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: `/${locale}${path}`, languages: { en: `/en${path}`, ar: `/ar${path}`, "x-default": `/en${path}` } },
    openGraph: {
      ...(title ? { title: `${title} — Talos` } : {}),
      description,
      url: `/${locale}${path}`,
      siteName: "Talos",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_SA",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", ...(title ? { title: `${title} — Talos` } : {}), description, images: [image.url] },
  };
}
