"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Dict } from "@/content/en";

const KEY = "talos-consent";
const EVENT = "talos-consent-change";
type Choice = "accepted" | "declined" | null;

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
const read = (): Choice => {
  try {
    const v = localStorage.getItem(KEY);
    return v === "accepted" || v === "declined" ? v : null;
  } catch {
    return null;
  }
};
function save(v: Choice) {
  try {
    if (v) localStorage.setItem(KEY, v);
    else localStorage.removeItem(KEY);
  } catch {}
  document.documentElement.classList.toggle("consent-set", Boolean(v));
  window.dispatchEvent(new Event(EVENT));
}

/*
 * The server renders the banner (choice unknown), so it paints with the page instead of
 * popping in after JavaScript. For returning visitors, an inline script in the layout adds
 * .consent-set to <html> before first paint, and CSS hides the banner until React removes it.
 */
const useChoice = () => useSyncExternalStore(subscribe, read, () => null);

/**
 * Consent banner. The site sets no tracking cookies; the only optional measurement is
 * Vercel's cookie-free Analytics and Speed Insights, which load only after "Accept".
 */
export function CookieConsent({ t, locale }: { t: Dict["cookieBanner"]; locale: "en" | "ar" }) {
  const choice = useChoice();
  if (choice === "accepted") return (<><Analytics /><SpeedInsights /></>);
  if (choice === "declined") return null;
  return (
    <section data-consent-banner aria-label={t.label} className="fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:start-6 sm:bottom-6 sm:max-w-md print:hidden">
      <div className="rounded-3xl bg-ink p-5 text-bone shadow-[0_24px_48px_-16px_rgba(15,17,21,0.55)] sm:p-6">
        <p className="leading-relaxed">{t.text}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => save("accepted")} className="h-11 rounded-full bg-bronze-deep px-5 font-semibold text-white transition-[scale] active:scale-[0.96]">{t.accept}</button>
          <button type="button" onClick={() => save("declined")} className="h-11 rounded-full border-2 border-graphite-2 px-5 font-semibold transition-[scale] hover:border-ash active:scale-[0.96]">{t.decline}</button>
          <Link href={`/${locale}/legal/cookies`} className="-my-2.5 ms-auto py-2.5 text-sm text-ash underline underline-offset-4 hover:text-bone">{t.more}</Link>
        </div>
      </div>
    </section>
  );
}

/** Footer link that clears the stored choice so the banner asks again. */
export function CookieSettingsButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <button type="button" onClick={() => save(null)} className={className}>
      {label}
    </button>
  );
}
