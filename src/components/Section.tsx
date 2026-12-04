import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] uppercase ${dark ? "text-ash" : "text-muted"}`}>
      <span className="size-2 rounded-full bg-bronze" />
      {children}
    </div>
  );
}

export function SectionHead({ eyebrow, title, intro, dark = false, className = "" }: { eyebrow: string; title: string; intro?: string; dark?: boolean; className?: string }) {
  return (
    <Reveal className={`max-w-3xl ${className}`}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 className="font-display mt-5 text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">{title}</h2>
      {intro && <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? "text-ash" : "text-ink-2"}`}>{intro}</p>}
    </Reveal>
  );
}

/** Page header used on inner pages. */
export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden px-6 pt-40 pb-16 sm:px-10 lg:pt-48 lg:pb-24">
      <div className="mx-auto max-w-[1328px]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-display mt-6 max-w-5xl text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-7xl lg:text-[88px]">{title}</h1>
        {intro && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-2 sm:text-xl">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
