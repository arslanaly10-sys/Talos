import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import en, { services, guideSlug } from "@/content/en";

const paths = [
  "",
  "/services",
  ...services.map((s) => `/services/${s}`),
  "/ai-agents",
  "/work",
  ...Object.keys(en.workPage.casePages).map((s) => `/work/${s}`),
  "/insights",
  `/insights/${guideSlug}`,
  "/about",
  "/careers",
  "/contact",
  "/legal/privacy",
  "/legal/terms",
  "/legal/cookies",
];

/** Every page in English and Arabic, each listing its other-language version. */
export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((p) =>
    (["en", "ar"] as const).map((lang) => ({
      url: `${siteUrl}/${lang}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p.split("/").length > 2 ? 0.6 : 0.8,
      alternates: { languages: { en: `${siteUrl}/en${p}`, ar: `${siteUrl}/ar${p}` } },
    })),
  );
}
