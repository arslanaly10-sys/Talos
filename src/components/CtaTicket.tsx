import Link from "next/link";
import type { Dict } from "@/content/en";
import { ArrowUpRight, Chip, Cloud, Lock, Shield, Wheel } from "./Icons";
import { Scribble } from "./Scribble";

/* ---------- Mosaic tiles (Talos's own tech "photos") ---------- */

const tiles: React.ReactNode[] = [
  // 0 terminal
  <div key="t" className="flex h-full flex-col justify-center bg-graphite p-5 font-mono text-[11px] leading-[1.8] text-ash" dir="ltr">
    <div><span className="text-bronze-light">$</span> talos audit --all</div>
    <div className="text-signal">✓ 0 critical findings</div>
    <div className="text-signal">✓ SOC 2 controls pass</div>
  </div>,
  // 1 bronze shield
  <div key="s" className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_35%_30%,#E8B07A,#B8732E_55%,#6E3F12)] text-[#FFF6EA]"><Shield size={64} /></div>,
  // 2 uptime
  <div key="u" className="flex h-full flex-col justify-end gap-2 bg-white p-5">
    <div className="flex h-20 items-end gap-1.5">
      {[45, 70, 55, 85, 65, 95].map((h, i) => <div key={i} className={`flex-1 rounded-sm ${i % 2 ? "bg-volt" : "bg-volt-soft"}`} style={{ height: `${h}%` }} />)}
    </div>
    <div className="font-mono text-[11px] text-muted" dir="ltr">uptime 99.99%</div>
  </div>,
  // 3 chip
  <div key="c" className="flex h-full items-center justify-center bg-ink text-signal"><Chip size={64} /></div>,
  // 4 ISO
  <div key="i" className="flex h-full items-center justify-center bg-sand" dir="ltr">
    <div className="flex size-24 flex-col items-center justify-center rounded-full border-[3px] border-ink">
      <span className="font-display text-base font-extrabold">ISO</span><span className="font-mono text-[11px]">27001</span>
    </div>
  </div>,
  // 5 cloud
  <div key="cl" className="flex h-full items-center justify-center bg-volt text-white"><Cloud size={72} /></div>,
  // 6 24/7
  <div key="247" className="flex h-full items-center justify-center bg-marker" dir="ltr"><span className="font-display text-5xl font-black tracking-tight text-ink">24/7</span></div>,
  // 7 SOC 2
  <div key="soc" className="flex h-full items-center justify-center bg-graphite" dir="ltr">
    <div className="flex size-24 flex-col items-center justify-center rounded-full border-2 border-bronze">
      <span className="font-display text-sm font-extrabold text-bronze-light">SOC 2</span><span className="font-mono text-[10px] text-ash">TYPE II</span>
    </div>
  </div>,
  // 8 node graph
  <div key="n" className="flex h-full items-center justify-center bg-white p-4">
    <svg aria-hidden="true" viewBox="0 0 188 90" className="w-full max-w-44" fill="none" stroke="#2F5BFF" strokeWidth="1.6">
      <path d="M20 45 70 18M20 45l50 27M70 18l50 27M70 72l50-27M120 45l48-25M120 45l48 25M70 18v54" />
      <g fill="#fff" strokeWidth="2.4"><circle cx="20" cy="45" r="7" /><circle cx="70" cy="18" r="7" /><circle cx="70" cy="72" r="7" /><circle cx="168" cy="20" r="7" /><circle cx="168" cy="70" r="7" /></g>
      <circle cx="120" cy="45" r="10" fill="#B8732E" stroke="#B8732E" />
    </svg>
  </div>,
  // 9 lock
  <div key="l" className="flex h-full items-center justify-center bg-bronze-deep text-[#FFF6EA]"><Lock size={60} /></div>,
  // 10 800+
  <div key="800" className="flex h-full flex-col justify-end bg-ink p-5" dir="ltr">
    <span className="font-display text-5xl font-black tracking-tight text-bone">800<span className="text-bronze">+</span></span>
    <span className="mt-1 font-mono text-[11px] text-ash">engineers</span>
  </div>,
  // 11 k8s wheel
  <div key="k" className="flex h-full items-center justify-center bg-parchment text-ink [&_circle:nth-of-type(2)]:fill-bronze [&_circle:nth-of-type(2)]:stroke-bronze"><Wheel size={64} /></div>,
];

// 18 cells: 6 columns × 3 rows on desktop
const order = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 5, 3, 6, 1, 0, 4];

function PunchHoles({ side }: { side: "start" | "end" }) {
  const pos = side === "start" ? "start-4 sm:start-6" : "end-4 sm:end-6";
  const line = side === "start" ? "start-11 sm:start-14" : "end-11 sm:end-14";
  return (
    <>
      <div className={`absolute inset-y-0 ${line} border-s border-dashed border-line`} aria-hidden="true" />
      {["top-[14%]", "top-1/2 -translate-y-1/2", "bottom-[14%]"].map((v) => (
        <span
          key={v}
          aria-hidden="true"
          className={`absolute ${pos} ${v} size-6 rounded-full bg-night shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] sm:size-7`}
        />
      ))}
    </>
  );
}

export function CtaTicket({ t, locale }: { t: Dict; locale: "en" | "ar" }) {
  return (
    <section className="relative isolate overflow-hidden py-16 sm:py-24" aria-labelledby="cta-title">
      {/* Mosaic */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 grid grid-cols-3 grid-rows-4 gap-1.5 md:grid-cols-6 md:grid-rows-3">
        {order.map((tileIndex, i) => (
          <div key={i} className={`overflow-hidden ${i >= 12 ? "hidden md:block" : ""}`}>{tiles[tileIndex]}</div>
        ))}
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-night/40" />

      {/* Ticket */}
      <div className="px-4 sm:px-10">
        <div className="relative mx-auto max-w-[780px] rounded-md bg-parchment px-16 py-14 text-center text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] sm:px-24 sm:py-16">
          <PunchHoles side="start" />
          <PunchHoles side="end" />

          <p className="font-[family-name:var(--font-hand)] text-2xl font-bold text-bronze sm:text-3xl">{t.cta.eyebrow}</p>
          <h2 id="cta-title" className="font-display relative mx-auto mt-3 inline-block text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">
            {t.cta.title}
            <Scribble variant="underline" className="absolute -bottom-4 start-0 h-4 w-full text-marker" />
          </h2>
          <p className="mx-auto mt-9 max-w-md text-base leading-relaxed text-ink-2 sm:text-lg">{t.cta.body}</p>

          <div className="mt-9 flex items-center justify-center gap-1.5">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex h-13 items-center rounded-full bg-bronze px-7 py-3.5 font-semibold text-white transition-colors hover:bg-bronze-deep"
            >
              {t.cta.button}
            </Link>
            <Link
              href={`/${locale}/contact`}
              aria-label={t.cta.button}
              tabIndex={-1}
              className="flex size-13 items-center justify-center rounded-full bg-bronze text-white transition-transform hover:rotate-45 hover:bg-bronze-deep"
            >
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <p className="mt-6 text-sm text-muted">
            {t.cta.orEmail} <span className="font-medium text-ink underline decoration-bronze underline-offset-4">{t.contactInfo.email}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
