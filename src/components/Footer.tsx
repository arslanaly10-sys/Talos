import Link from "next/link";
import type { Dict } from "@/content/en";
import { services } from "@/content/en";
import { ArrowUpRight } from "./Icons";
import { Scribble } from "./Scribble";

async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer({ locale, t }: { locale: "en" | "ar"; t: Dict }) {
  const p = (path = "") => `/${locale}${path}`;
  return (
    <footer className="relative overflow-hidden bg-night text-bone">
      {/* CTA */}
      <section className="mx-auto max-w-[1328px] px-6 pt-28 pb-20 text-center sm:px-10 lg:pt-36">
        <h2 className="font-display relative mx-auto inline-block text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
          {t.cta.title}
          <Scribble variant="underline" className="absolute -bottom-7 start-0 h-5 w-full text-marker" />
        </h2>
        <p className="mx-auto mt-12 max-w-xl text-lg text-ash">{t.cta.body}</p>
        <Link
          href={p("/contact")}
          className="mt-10 inline-flex h-14 items-center gap-3 rounded-full bg-bone ps-7 pe-2 text-lg font-semibold text-ink transition-colors hover:bg-bronze-light"
        >
          {t.cta.button}
          <span className="flex size-10 items-center justify-center rounded-full bg-bronze text-white"><ArrowUpRight /></span>
        </Link>
        <p className="mt-6 text-sm text-ash">
          {t.cta.orEmail} <span className="text-bone underline decoration-bronze underline-offset-4">{t.contactInfo.email}</span>
        </p>
      </section>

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
