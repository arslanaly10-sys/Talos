import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { Scribble } from "./Scribble";

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] uppercase ${dark ? "text-ash" : "text-muted"}`}>
      <span className="size-2 rounded-full bg-bronze" />
      {children}
    </div>
  );
}

/** Underline one word of a title with the marker scribble (the One Hand: at most one per section). */
export function Marked({ title, mark }: { title: string; mark?: string }) {
  const i = mark ? title.indexOf(mark) : -1;
  if (!mark || i < 0) return <>{title}</>;
  // Keep punctuation that follows the marked word on the same line.
  const end = i + mark.length;
  const punct = /^[^\s]*/.exec(title.slice(end))?.[0] ?? "";
  return (
    <>
      {title.slice(0, i)}
      <span className="whitespace-nowrap">
        <span className="relative isolate inline-block">
          {mark}
          <Scribble variant="underline" className="absolute -bottom-[0.18em] -left-[2%] -z-10 h-[0.22em] w-[104%] text-marker" />
        </span>
        {punct}
      </span>
      {title.slice(end + punct.length)}
    </>
  );
}

/** `compact` is the quieter head for supporting chapters, so the page doesn't open every section at full volume. */
export function SectionHead({ eyebrow, title, intro, dark = false, className = "", mark, compact = false }: { eyebrow: string; title: string; intro?: string; dark?: boolean; className?: string; mark?: string; compact?: boolean }) {
  return (
    <Reveal className={`${compact ? "max-w-4xl" : "max-w-3xl"} ${className}`}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 className={`font-display mt-5 leading-[1.05] font-extrabold tracking-tight ${compact ? "text-3xl sm:text-4xl lg:text-[44px]" : "text-4xl sm:text-5xl lg:text-6xl"}`}><Marked title={title} mark={mark} /></h2>
      {intro && <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? "text-ash" : "text-ink-2"}`}>{intro}</p>}
    </Reveal>
  );
}

/** Page header used on inner pages. */
export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-12 sm:px-10 lg:pt-40 lg:pb-16">
      <div className="mx-auto max-w-[1328px]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-display mt-6 max-w-5xl text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-7xl lg:text-[88px]">{title}</h1>
        {intro && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-2 sm:text-xl">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
