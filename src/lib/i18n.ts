import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import en from "@/content/en";
import ar from "@/content/ar";

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

const dictionaries = { en, ar };

export const hasLocale = (l: string): l is Locale =>
  (locales as readonly string[]).includes(l);

export const dirOf = (l: Locale) => (l === "ar" ? "rtl" : "ltr");

/** Current locale + dictionary, read from the [lang] root param. */
export async function getI18n() {
  const l = await lang();
  if (!hasLocale(l)) notFound();
  return { locale: l, t: dictionaries[l] };
}
