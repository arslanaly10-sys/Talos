"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";
import { ArrowUpRight, Menu, Close } from "./Icons";
import type { Dict } from "@/content/en";

type Props = { locale: "en" | "ar"; nav: Dict["nav"] };

export function Header({ locale, nav }: Props) {
  const pathname = usePathname() ?? `/${locale}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const other = locale === "en" ? "ar" : "en";
  const rest = pathname.replace(/^\/(en|ar)(?=\/|$)/, "");
  const switchHref = `/${other}${rest}`;

  const links = [
    { href: `/${locale}`, label: nav.home, exact: true },
    { href: `/${locale}/services`, label: nav.services },
    { href: `/${locale}/work`, label: nav.work },
    { href: `/${locale}/insights`, label: nav.insights },
    { href: `/${locale}/about`, label: nav.about },
    { href: `/${locale}/careers`, label: nav.careers },
  ];
  const isActive = (href: string, exact?: boolean) => (exact ? pathname === href : pathname.startsWith(href));

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5 lg:px-14">
        <nav
          aria-label="Main"
          className={`mx-auto flex h-16 max-w-[1328px] items-center justify-between rounded-full bg-white/95 ps-3 pe-2 backdrop-blur transition-shadow duration-300 ${scrolled ? "shadow-[0_12px_32px_-16px_rgba(15,17,21,0.35)]" : "shadow-[0_8px_24px_-18px_rgba(15,17,21,0.3)]"}`}
        >
          <Link href={`/${locale}`} className="flex items-center gap-2.5" aria-label="Talos — home">
            <LogoMark />
            <span className="flex flex-col leading-tight">
              <span className="wordmark font-display text-[17px] font-extrabold">Talos</span>
              <span className="hidden text-[11px] text-muted sm:block">{nav.tagline}</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 text-[15px] font-medium lg:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href, l.exact) ? "page" : undefined}
                className={`rounded-full px-4 py-2.5 transition-colors hover:bg-sand ${isActive(l.href, l.exact) ? "bg-sand" : ""}`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={switchHref}
              hrefLang={other}
              aria-label={nav.switchLabel}
              className={`flex h-11 items-center rounded-full border border-line px-4 text-sm font-semibold transition-colors hover:border-ink ${other === "ar" ? "font-[family-name:var(--font-arabic)]" : ""}`}
            >
              {nav.switchTo}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="hidden h-11 items-center gap-2.5 rounded-full bg-ink ps-5 pe-1.5 text-[15px] font-semibold text-white transition-colors hover:bg-bronze-deep sm:flex"
            >
              {nav.cta}
              <span className="flex size-8 items-center justify-center rounded-full bg-bronze"><ArrowUpRight size={14} /></span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={nav.menu}
              className="flex size-11 items-center justify-center rounded-full bg-ink text-white lg:hidden"
            >
              <Menu />
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={nav.menu}
        className={`fixed inset-0 z-[60] flex flex-col bg-ink p-6 text-bone transition-[opacity,visibility] duration-300 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div className="flex items-center justify-between">
          <span className="text-sm text-ash">{nav.menu}</span>
          <button type="button" onClick={() => setOpen(false)} aria-label={nav.close} className="flex size-11 items-center justify-center rounded-full border border-graphite-2">
            <Close />
          </button>
        </div>
        <ul className="mt-10 flex flex-col gap-2">
          {[...links, { href: `/${locale}/contact`, label: nav.contact }].map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)} className="font-display block py-1 text-4xl font-medium tracking-tight hover:text-bronze-light">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href={`/${locale}/contact`} onClick={() => setOpen(false)} className="mt-auto flex h-14 items-center justify-center gap-2 rounded-full bg-bronze font-semibold text-ink">
          {nav.cta} <ArrowUpRight size={14} />
        </Link>
      </div>
    </>
  );
}
