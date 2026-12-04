import Link from "next/link";
import type { Dict } from "@/content/en";
import { Scribble } from "./Scribble";
import { ArrowDown, Chip, Cloud, Lock, Wheel } from "./Icons";

/** A floating object: outer handles position + tilt, inner bobs. */
function Float({ pos, rot, delay = 0, children, mobile = false }: { pos: string; rot: number; delay?: number; children: React.ReactNode; mobile?: boolean }) {
  return (
    <div className={`absolute ${pos} ${mobile ? "" : "hidden lg:block"}`} style={{ transform: `rotate(${rot}deg)` }}>
      <div className="animate-bob" style={{ animationDelay: `${-delay}s` }}>{children}</div>
    </div>
  );
}

const card = "rounded-[18px] bg-white shadow-[0_24px_40px_-20px_rgba(15,17,21,0.35)]";

export function Hero({ t, locale }: { t: Dict; locale: "en" | "ar" }) {
  const c = t.hero.cards;
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden" aria-labelledby="hero-title">
      <div className="relative mx-auto h-full min-h-[100svh] max-w-[1440px]" dir="ltr">
        {/* ---- Floating objects ---- */}
        <Float pos="left-[7%] top-[17%]" rot={-8} delay={0}>
          <div className={`${card} flex w-[224px] items-center gap-3 p-4`}>
            <svg aria-hidden="true" width="44" height="48" viewBox="0 0 22 24" fill="#B8732E" stroke="#7A4A18"><path d="M11 1.5 20 5v7c0 5.5-4 9.2-9 10.5C6 21.2 2 17.5 2 12V5z" /><path d="m7 12 3 3 5-6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /></svg>
            <div className="text-[13px] leading-snug" dir="auto"><div className="font-semibold">{c.threat}</div><div className="font-mono text-[11px] text-muted">0.3s · {c.threatSub}</div></div>
          </div>
        </Float>

        <Float pos="left-[23%] top-[13%]" rot={6} delay={2}>
          <div className="flex h-[120px] w-[150px] flex-col justify-between rounded-[18px] bg-ink p-4 text-signal shadow-[0_24px_40px_-20px_rgba(15,17,21,0.45)]">
            <Chip size={46} />
            <div className="font-mono text-[11px] text-bone" dir="auto">{c.ai}</div>
          </div>
        </Float>

        <Float pos="right-[22%] top-[14%]" rot={-5} delay={3}>
          <div className={`${card} w-[230px] p-4`}>
            <div className="flex justify-between text-xs text-muted" dir="auto"><span>{c.uptime}</span><span className="font-mono font-medium text-ink">99.99%</span></div>
            <div className="mt-2.5 flex h-14 items-end gap-1.5">
              {[40, 62, 48, 80, 70, 95].map((h, i) => (
                <div key={i} className={`flex-1 rounded ${i === 3 || i === 5 ? "bg-volt" : "bg-volt-soft"}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </Float>

        <Float pos="right-[6%] top-[18%]" rot={9} delay={1} mobile>
          <div className="flex size-[84px] items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#E8B07A,#B8732E_55%,#6E3F12)] text-[#FFF6EA] shadow-[0_30px_40px_-20px_rgba(110,63,18,0.6)] lg:size-[140px]">
            <Lock size={48} className="size-9 lg:size-14" />
          </div>
        </Float>

        <Float pos="left-[3%] top-[62%]" rot={5} delay={4}>
          <div className="w-[250px] rounded-2xl bg-ink px-4 py-3.5 font-mono text-xs leading-[1.7] text-ash shadow-[0_24px_40px_-20px_rgba(15,17,21,0.45)]">
            <div className="mb-2 flex gap-1.5"><span className="size-2 rounded-full bg-[#FF6A3D]" /><span className="size-2 rounded-full bg-marker" /><span className="size-2 rounded-full bg-signal" /></div>
            <div><span className="text-bronze-light">$</span> talos deploy --secure</div>
            <div className="text-signal">✓ {c.terminal1}</div>
            <div className="text-signal">✓ {c.terminal2}</div>
          </div>
        </Float>

        <Float pos="left-[23%] top-[71%]" rot={-10} delay={2}>
          <div className="flex size-28 flex-col items-center justify-center rounded-full border-[3px] border-ink bg-white shadow-[0_24px_40px_-20px_rgba(15,17,21,0.35)]">
            <span className="font-display text-lg font-extrabold">ISO</span><span className="font-mono text-xs">27001</span>
          </div>
        </Float>

        <Float pos="left-[40%] top-[76%]" rot={-4} delay={1}>
          <div className={`${card} flex size-[120px] items-center justify-center rounded-[22px] text-ink [&_circle:nth-of-type(2)]:fill-bronze [&_circle:nth-of-type(2)]:stroke-bronze`}>
            <Wheel size={64} />
          </div>
        </Float>

        <Float pos="left-[5%] top-[15%] lg:left-auto lg:right-[17%] lg:top-[71%]" rot={6} delay={3} mobile>
          <div className="flex w-[132px] flex-col gap-2.5 rounded-[18px] bg-volt p-3.5 lg:p-4 text-white shadow-[0_24px_40px_-20px_rgba(47,91,255,0.6)] lg:w-[170px]">
            <Cloud size={44} />
            <div className="font-mono text-[11px]">{c.cloud}</div>
          </div>
        </Float>

        <Float pos="right-[3%] top-[60%]" rot={-7} delay={5}>
          <div className={`${card} w-[220px] p-4`}>
            <svg aria-hidden="true" viewBox="0 0 188 90" className="w-full" fill="none" stroke="#2F5BFF" strokeWidth="1.6">
              <path d="M20 45 70 18M20 45l50 27M70 18l50 27M70 72l50-27M120 45l48-25M120 45l48 25M70 18v54" />
              <g fill="#fff" strokeWidth="2.4"><circle cx="20" cy="45" r="7" /><circle cx="70" cy="18" r="7" /><circle cx="70" cy="72" r="7" /><circle cx="168" cy="20" r="7" /><circle cx="168" cy="70" r="7" /></g>
              <circle cx="120" cy="45" r="10" fill="#B8732E" stroke="#B8732E" />
            </svg>
            <div className="mt-1.5 text-xs text-muted" dir="auto">{c.pipeline}</div>
          </div>
        </Float>

        {/* ---- Wordmark ---- */}
        <div className="absolute inset-x-0 top-[34%] z-10 flex flex-col items-center px-4 lg:top-[33%]">
          <h1 id="hero-title" className="wordmark font-display relative text-[clamp(84px,17vw,240px)] leading-none font-black tracking-[-0.05em]">
            <Scribble variant="spark" className="absolute -top-[18%] -left-[10%] w-[0.32em] text-bronze" />
            TAL
            <span className="relative inline-block">
              O
              <Scribble variant="loop" className="absolute -top-[14%] -left-[22%] h-[1.22em] w-[1.42em] text-volt" />
            </span>
            S
            <Scribble variant="bolt" className="absolute -top-[22%] -right-[9%] h-[0.7em] w-[0.36em] text-bronze" />
            <Scribble variant="underline" className="absolute -bottom-[16%] left-[-4%] h-[0.28em] w-[108%] text-marker" />
            <span className="sr-only"> — {t.hero.tagline}</span>
          </h1>
          <p className="mt-10 max-w-xl text-center text-lg font-medium text-ink-2 sm:text-xl" dir={locale === "ar" ? "rtl" : "ltr"} aria-hidden="true">
            {t.hero.tagline}
          </p>
        </div>

        {/* ---- Bottom corners ---- */}
        <div className="absolute inset-x-0 bottom-8 z-10 flex flex-col gap-6 px-6 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-14" dir={locale === "ar" ? "rtl" : "ltr"}>
          <div className="text-[28px] leading-[1.1] font-medium tracking-tight sm:text-[34px]">
            <div>{t.hero.leftA}</div>
            <div className="text-bronze-deep">{t.hero.leftB}</div>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden text-end font-mono text-xs leading-relaxed text-muted uppercase sm:block">
              {t.hero.stats}<br />{t.hero.stats2}
            </div>
            <Link href="#services" className="flex h-13 items-center gap-2.5 rounded-full border-2 border-ink px-6 py-3 font-semibold transition-colors hover:bg-ink hover:text-white">
              {t.hero.cta} <ArrowDown size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
