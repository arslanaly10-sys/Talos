import { Wordmark } from "./Logo";
import Link from "next/link";
import type { Dict } from "@/content/en";
import { services } from "@/content/en";
import { CtaTicket } from "./CtaTicket";
import { CookieSettingsButton } from "./CookieConsent";
import { isPlaceholder } from "@/lib/placeholder";

async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer({ locale, t }: { locale: "en" | "ar"; t: Dict }) {
  const p = (path = "") => `/${locale}${path}`;
  const ci = t.contactInfo;
  const phone = isPlaceholder(ci.phone) ? null : ci.phone;
  const email = isPlaceholder(ci.email) ? null : ci.email;
  const offices = ci.offices.filter((o) => !isPlaceholder(o));
  const hasContact = Boolean(phone || email || offices.length);
  return (
    <footer className="relative overflow-hidden bg-night text-bone">
      <CtaTicket t={t} locale={locale} />

      {/* Columns */}
      <div className="px-6 sm:px-10">
      <div className={`mx-auto grid max-w-[1328px] grid-cols-2 gap-10 border-t border-graphite-2 py-14 ${hasContact ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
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
        {hasContact && (
          <div>
            <h3 className="font-mono text-xs tracking-[0.14em] text-ash uppercase">{t.footer.company}</h3>
            <ul className="mt-4 space-y-2.5 text-ash">
              {phone && <li dir="ltr" className="text-start"><a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="hover:text-bronze-light">{phone}</a></li>}
              {email && <li><a href={`mailto:${email}`} className="hover:text-bronze-light">{email}</a></li>}
              {offices.map((o) => <li key={o}>{o}</li>)}
            </ul>
          </div>
        )}
        <div>
          <h3 className="font-mono text-xs tracking-[0.14em] text-ash uppercase">{t.footer.legal}</h3>
          <ul className="mt-4 space-y-2.5">
            <li><Link href={p("/legal/privacy")} className="hover:text-bronze-light">{t.footer.privacy}</Link></li>
            <li><Link href={p("/legal/terms")} className="hover:text-bronze-light">{t.footer.terms}</Link></li>
            <li><Link href={p("/legal/cookies")} className="hover:text-bronze-light">{t.footer.cookies}</Link></li>
            <li><CookieSettingsButton label={t.cookieBanner.settings} className="text-start hover:text-bronze-light" /></li>
          </ul>
        </div>
      </div>
      </div>

      {/* Certifications: the proof travels with every page. */}
      <div className="px-6 sm:px-10">
        <ul aria-label={t.footer.certs} className="mx-auto flex max-w-[1328px] flex-wrap gap-2.5 border-t border-graphite-2 pt-8 pb-8">
          {t.home.certs.map((c) => (
            <li key={c.name} dir="ltr" className="flex items-center gap-2 rounded-full border border-bronze/50 px-3.5 py-1.5 font-mono text-xs text-bone">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-bronze-light" />{c.name}
            </li>
          ))}
        </ul>
      </div>

      <div className="px-6 sm:px-10"><div className="mx-auto flex max-w-[1328px] flex-wrap items-center justify-between gap-4 pb-6 text-sm text-ash">
        <span>© {await copyrightYear()} Talos. {t.footer.formerly} {t.footer.rights}</span>
        <span>{t.footer.blurb}</span>
      </div></div>

      {/* Giant wordmark */}
      <div dir="ltr" className="pointer-events-none select-none px-6 pt-4 pb-8 text-bronze sm:px-10 lg:px-14 lg:pb-12">
        <Wordmark className="mx-auto block h-auto w-full max-w-[1600px]" />
      </div>
    </footer>
  );
}
