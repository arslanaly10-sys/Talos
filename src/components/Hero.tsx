import type { Dict } from "@/content/en";
import { SplitButton } from "./SplitButton";
import { Chip, Cloud, Lock, Shield } from "./Icons";
import { Marked } from "./Section";
import { clients } from "@/content/clients";

/** The four most recognisable client marks; the rest of the wall lives further down. */
export const heroLogoSlugs = ["neom", "aramco", "visa", "tamimi-group"];
const heroLogos = heroLogoSlugs.map((s) => clients.find((c) => c.slug === s)).filter((c) => c?.logo);
/** Optical sizing: the square emblems need more height than the Aramco wordmark to carry the same weight. */
const heroLogoSize: Record<string, string> = { neom: "h-14", "tamimi-group": "h-14", visa: "h-11", aramco: "h-8" };

/** A floating object: outer handles position + tilt, inner bobs. Decorative only. */
function Float({ pos, rot, delay = 0, children }: { pos: string; rot: number; delay?: number; children: React.ReactNode }) {
  return (
    <div aria-hidden="true" className={`absolute ${pos} hidden xl:block [@media(max-height:760px)]:hidden`} style={{ transform: `rotate(${rot}deg)` }}>
      <div className="animate-bob" style={{ animationDelay: `${-delay}s` }}>{children}</div>
    </div>
  );
}

const card = "rounded-[18px] bg-white shadow-[0_24px_40px_-20px_rgba(15,17,21,0.35)]";

/*
 * One floating object per core practice:
 * AI (chip), Data (pipeline), Cloud (cloud),
 * Engineering (deploy terminal), Cybersecurity (bronze lock).
 */
export function Hero({ t, locale }: { t: Dict; locale: "en" | "ar" }) {
  const c = t.hero.cards;
  const dir = locale === "ar" ? "rtl" : "ltr";
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden" aria-labelledby="hero-title">
      <div className="relative mx-auto max-w-[1440px]" dir="ltr">
        <div className="absolute inset-0">
        {/* ---- Floating objects ---- */}
        <Float pos="left-[7%] top-[23%] 2xl:left-[3%]" rot={6} delay={2}>
          <div className="flex h-[124px] w-[156px] flex-col justify-between rounded-[18px] bg-ink p-4 text-signal shadow-[0_24px_40px_-20px_rgba(15,17,21,0.45)]">
            <Chip size={46} />
            <div className="font-mono text-xs text-bone" dir="auto">{c.ai}</div>
          </div>
        </Float>

        <Float pos="right-[3%] top-[45%]" rot={-5} delay={3}>
          <div className={`${card} w-[220px] p-4`}>
            <div className="mb-1.5 text-xs text-muted" dir="auto">{c.pipeline}</div>
            <svg aria-hidden="true" viewBox="0 0 188 90" className="w-full" fill="none" stroke="#2F5BFF" strokeWidth="1.6">
              <path d="M20 45 70 18M20 45l50 27M70 18l50 27M70 72l50-27M120 45l48-25M120 45l48 25M70 18v54" />
              <g fill="#fff" strokeWidth="2.4"><circle cx="20" cy="45" r="7" /><circle cx="70" cy="18" r="7" /><circle cx="70" cy="72" r="7" /><circle cx="168" cy="20" r="7" /><circle cx="168" cy="70" r="7" /></g>
              <circle cx="120" cy="45" r="10" fill="#B8732E" stroke="#B8732E" />
            </svg>
          </div>
        </Float>

        <Float pos="right-[5%] top-[19%]" rot={9} delay={1}>
          <div className="flex size-[136px] items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#E8B07A,#B8732E_55%,#6E3F12)] text-[#FFF6EA] shadow-[0_30px_40px_-20px_rgba(110,63,18,0.6)]">
            <Lock size={56} />
          </div>
        </Float>

        <Float pos="left-[3%] top-[64%]" rot={5} delay={4}>
          <div dir="ltr" className="w-[228px] rounded-2xl bg-ink px-4 py-3.5 font-mono text-xs leading-[1.7] text-ash shadow-[0_24px_40px_-20px_rgba(15,17,21,0.45)]">
            <div className="mb-2 flex gap-1.5"><span className="size-2 rounded-full bg-[#FF6A3D]" /><span className="size-2 rounded-full bg-marker" /><span className="size-2 rounded-full bg-signal" /></div>
            <div><span className="text-bronze-light">$</span> talos deploy --secure</div>
            <div className="text-signal">✓ {c.terminal1}</div>
            <div className="text-signal">✓ {c.terminal2}</div>
          </div>
        </Float>

        <Float pos="left-[5%] top-[44%]" rot={-6} delay={3}>
          <div className="flex w-[170px] flex-col gap-2.5 rounded-[18px] bg-volt p-4 text-white shadow-[0_24px_40px_-20px_rgba(47,91,255,0.6)]">
            <Cloud size={40} />
            <div className="font-mono text-xs">{c.cloud}</div>
          </div>
        </Float>
        </div>

        {/* ---- Promise first, then the signature, the buttons, and the proof band ---- */}
        <div className="relative z-10 flex min-h-[100svh] flex-col px-5 pt-[clamp(104px,16svh,184px)] pb-6 sm:px-10 sm:pb-8 lg:px-14">
          <div className="mx-auto flex max-w-[1000px] flex-col items-center text-center" dir={dir}>
            <h1 id="hero-title" className="font-display text-[length:clamp(34px,min(6.4vw,8.6svh),92px)] leading-[1.04] font-black tracking-[-0.035em] text-balance">
              <Marked title={t.hero.tagline} mark={t.hero.taglineMark} />
            </h1>
            <p aria-hidden="true" className="mt-6 flex items-center gap-3 text-muted [@media(min-height:860px)]:mt-8" dir="ltr">
              <span className="h-px w-10 bg-current" />
              <span className="wordmark font-display text-[length:clamp(26px,3.2vw,40px)] leading-none font-black tracking-[-0.05em] text-ink">TALOS</span>
              <span className="h-px w-10 bg-current" />
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-2 sm:text-lg [@media(min-height:860px)]:mt-8">{t.hero.position}</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 [@media(min-height:860px)]:mt-9">
              <SplitButton href={`/${locale}/contact`}>{t.nav.cta}</SplitButton>
              <SplitButton href="#services" tone="outline" icon="down" className="max-sm:hidden">{t.hero.cta}</SplitButton>
            </div>
          </div>

          <div className="mt-auto flex flex-col items-center gap-5 pt-10 text-center lg:flex-row lg:items-end lg:justify-between lg:text-start [@media(min-height:860px)]:pt-14" dir={dir}>
            <div className="text-[15px] leading-relaxed font-medium text-ink-2 sm:text-base">
              <p>
                {t.hero.proof.split(" · ").map((fact, i) => (
                  <span key={fact}>{i > 0 && " · "}<span className="whitespace-nowrap">{fact}</span></span>
                ))}
              </p>
              <a href="#evidence" className="mt-0.5 inline-flex items-center gap-2 text-ink underline decoration-line decoration-2 underline-offset-4 hover:decoration-bronze">
                <Shield size={16} className="shrink-0 text-bronze-deep" />
                <span>{t.hero.certs}</span>
              </a>
            </div>
            <ul aria-label={t.home.clientsTitle} className="max-sm:[@media(max-height:740px)]:hidden flex flex-nowrap items-center justify-center gap-x-2 sm:gap-x-5 lg:gap-x-4 xl:gap-x-6" dir="ltr">
              {heroLogos.map((c) => c && (
                <li key={c.slug} className="flex h-14 w-[76px] items-center justify-center sm:w-24 xl:w-28">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.logo} alt={c.name} className={`${heroLogoSize[c.slug] ?? "h-12"} max-w-full object-contain`} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
