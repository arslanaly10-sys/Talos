import type { Dict } from "@/content/en";
import { SplitButton } from "./SplitButton";
import { Chip, Cloud, Lock, Shield } from "./Icons";
import { Scribble } from "./Scribble";
import { HeroVisual } from "./HeroVisual";
import { clients } from "@/content/clients";

/** The four most recognisable client marks; the rest of the wall lives further down. */
export const heroLogoSlugs = ["neom", "aramco", "visa", "tamimi-group"];
const heroLogos = heroLogoSlugs.map((s) => clients.find((c) => c.slug === s)).filter((c) => c?.logo);
/** Optical sizing: the square emblems need more height than the Aramco wordmark to carry the same weight. */
const heroLogoSize: Record<string, string> = { neom: "h-12", "tamimi-group": "h-12", visa: "h-8", aramco: "h-6" };

/** The headline rises in word by word; the marked word gets the hand-drawn underline once the words have landed. */
function HeroTitle({ title, mark }: { title: string; mark: string }) {
  const words = title.split(" ");
  return (
    <>
      {words.map((w, i) => {
        const at = mark ? w.indexOf(mark) : -1;
        const style = { animationDelay: `${0.08 + i * 0.07}s` };
        return (
          <span key={i}>
            {i > 0 && " "}
            <span className="hero-word inline-block" style={style}>
              {at < 0 ? w : (
                <>
                  {w.slice(0, at)}
                  <span className="relative isolate inline-block">
                    {mark}
                    <Scribble variant="underline" className="hero-underline absolute -bottom-[0.16em] -left-[2%] -z-10 h-[0.2em] w-[104%] text-bronze" />
                  </span>
                  {w.slice(at + mark.length)}
                </>
              )}
            </span>
          </span>
        );
      })}
    </>
  );
}

/** Glass chip that floats around the shield. Its parallax depth comes from --depth (see .hero-depth). */
function FloatChip({ pos, depth, delay, children }: { pos: string; depth: number; delay: number; children: React.ReactNode }) {
  return (
    <div className={`hero-depth hero-chip absolute ${pos}`} style={{ "--depth": `${depth}px`, animationDelay: `${delay}s` } as React.CSSProperties}>
      <div className="animate-bob" style={{ animationDelay: `${-delay * 2}s` }}>
        <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-graphite/85 px-3.5 py-2.5 text-[13px] font-medium text-bone shadow-[0_24px_48px_-24px_rgba(0,0,0,0.8)] backdrop-blur-md sm:text-[13px]">
          {children}
        </div>
      </div>
    </div>
  );
}

export function Hero({ t, locale }: { t: Dict; locale: "en" | "ar" }) {
  const c = t.hero.cards;
  const dir = locale === "ar" ? "rtl" : "ltr";
  return (
    <section className="hero-surface relative isolate overflow-hidden bg-night text-bone" aria-labelledby="hero-title">
      {/* Atmosphere: bronze light, a faint engineering grid and film grain. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-[20%] end-[-10%] size-[90vmax] rounded-full bg-[radial-gradient(circle,rgba(184,115,46,0.22),transparent_60%)]" />
        <div className="absolute -bottom-[30%] start-[-20%] size-[70vmax] rounded-full bg-[radial-gradient(circle,rgba(63,224,208,0.06),transparent_60%)]" />
        <div className="hero-grid absolute inset-0" />
        <div className="hero-grain absolute inset-0" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-[1440px] flex-col px-5 pt-[clamp(108px,15svh,168px)] pb-6 sm:px-10 sm:pb-8 lg:px-14" dir={dir}>
        <div className="grid flex-1 items-center gap-y-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-x-10">
          <div className="relative z-10">
            <a href="#evidence" className="hero-fade inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] py-1.5 ps-2 pe-3.5 text-[13px] font-medium text-ash transition-colors hover:border-bronze-light/50 hover:text-bone">
              <span className="flex size-6 items-center justify-center rounded-full bg-bronze-deep text-white"><Shield size={13} /></span>
              <span dir="ltr">{t.hero.certs}</span>
            </a>
            <h1 id="hero-title" className="mt-6 font-display text-[length:clamp(36px,min(5.4vw,8.4svh),84px)] leading-[1.04] font-black tracking-[-0.035em] text-balance text-white">
              <HeroTitle title={t.hero.tagline} mark={t.hero.taglineMark} />
            </h1>
            <p className="hero-fade mt-6 max-w-xl text-base leading-relaxed text-ash sm:text-lg [animation-delay:.55s]">{t.hero.position}</p>
            <div className="hero-fade mt-8 flex flex-wrap items-center gap-3 [animation-delay:.7s]">
              <SplitButton href={`/${locale}/contact`}>{t.nav.cta}</SplitButton>
              <SplitButton href="#services" tone="outline-light" icon="down" className="max-sm:hidden">{t.hero.cta}</SplitButton>
            </div>
          </div>

          <div className="relative max-lg:mx-auto max-lg:w-full max-lg:max-w-[360px] max-lg:[@media(max-height:760px)]:hidden">
            <HeroVisual>
              <FloatChip pos="top-[14%] start-[-4%]" depth={22} delay={1.7}>
                <span className="text-signal"><Chip size={18} /></span>
                <span dir="auto">{c.ai}</span>
              </FloatChip>
              <FloatChip pos="top-[52%] end-[-3%] max-xl:end-0" depth={30} delay={1.9}>
                <span className="text-bronze-light"><Lock size={16} /></span>
                <span dir="auto">{c.terminal2}</span>
              </FloatChip>
              <FloatChip pos="bottom-[8%] start-[4%]" depth={16} delay={2.1}>
                <span className="text-volt-soft"><Cloud size={18} /></span>
                <span dir="ltr">{c.cloud}</span>
              </FloatChip>
            </HeroVisual>
          </div>
        </div>

        <div className="hero-fade mt-8 flex flex-col items-center gap-5 border-t border-white/10 pt-6 text-center [animation-delay:.9s] lg:flex-row lg:justify-between lg:text-start">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-[15px] leading-relaxed font-medium text-bone sm:text-base lg:justify-start">
            {t.hero.proof.split(" · ").map((fact) => (
              <li key={fact} className="flex items-center gap-2 whitespace-nowrap"><span aria-hidden="true" className="size-1.5 rounded-full bg-bronze-light" />{fact}</li>
            ))}
          </ul>
          <div className="flex flex-col items-center gap-2.5 max-sm:[@media(max-height:740px)]:hidden lg:flex-row lg:gap-5">
          <p className="font-mono text-xs tracking-[0.16em] text-ash uppercase">{t.home.clientsTitle}</p>
          <ul aria-label={t.home.clientsTitle} className="flex flex-nowrap items-center justify-center gap-2 sm:gap-3" dir="ltr">
            {heroLogos.map((cl) => cl && (
              <li key={cl.slug} className="flex h-14 w-[78px] items-center justify-center rounded-2xl bg-bone px-2 sm:w-28">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cl.logo} alt={cl.name} className={`${heroLogoSize[cl.slug] ?? "h-10"} max-w-full object-contain`} />
              </li>
            ))}
          </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
