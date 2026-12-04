import Link from "next/link";
import type { Dict } from "@/content/en";
import { services } from "@/content/en";
import { CtaTicket } from "./CtaTicket";

async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer({ locale, t }: { locale: "en" | "ar"; t: Dict }) {
  const p = (path = "") => `/${locale}${path}`;
  return (
    <footer className="relative overflow-hidden bg-night text-bone">
      <CtaTicket t={t} locale={locale} />

      {/* Columns */}
      <div className="mx-auto grid max-w-[1328px] grid-cols-2 gap-10 border-t border-graphite-2 px-6 py-14 sm:px-10 md:grid-cols-4">
        <div>
          <h3 className="font-mono text-xs tracking-[0.14em] text-ash uppercase">{t.footer.menu}</h3>
          <ul className="mt-4 space-y-2.5">
            {[
              ["", t.nav.home], ["/services", t.nav.services], ["/work", t.nav.work], ["/insights", t.nav.insights],
              ["/about", t.nav.about], ["/careers", t.nav.careers], ["/contact", t.nav.contact],
            ].map(([h, l]) => (
              <li key={h}><Link href={p(h)} className="hover:text-bronze-light">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-xs tracking-[0.14em] text-ash uppercase">{t.footer.services}</h3>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => (
              <li key={s}><Link href={p(`/services/${s}`)} className="hover:text-bronze-light">{t.serviceDetails[s].name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-xs tracking-[0.14em] text-ash uppercase">{t.footer.company}</h3>
          <ul className="mt-4 space-y-2.5 text-ash">
            <li dir="ltr" className="text-start">{t.contactInfo.phone}</li>
            <li>{t.contactInfo.email}</li>
            {t.contactInfo.offices.map((o) => <li key={o}>{o}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-xs tracking-[0.14em] text-ash uppercase">{t.footer.legal}</h3>
          <ul className="mt-4 space-y-2.5">
            <li><Link href={p("/legal/privacy")} className="hover:text-bronze-light">{t.footer.privacy}</Link></li>
            <li><Link href={p("/legal/terms")} className="hover:text-bronze-light">{t.footer.terms}</Link></li>
            <li><Link href={p("/legal/cookies")} className="hover:text-bronze-light">{t.footer.cookies}</Link></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1328px] flex-wrap items-center justify-between gap-4 px-6 pb-6 text-sm text-ash sm:px-10">
        <span>© {await copyrightYear()} Talos. {t.footer.rights}</span>
        <span>{t.footer.blurb}</span>
      </div>

      {/* Giant wordmark */}
      <div aria-hidden="true" dir="ltr" className="wordmark font-display pointer-events-none -mb-[0.22em] select-none text-center text-[22vw] leading-none font-black tracking-[-0.05em] text-bronze">
        TALOS
      </div>
    </footer>
  );
}
