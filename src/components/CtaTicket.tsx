import type { Dict } from "@/content/en";
import { Chip, Cloud, Lock, Shield, Wheel } from "./Icons";
import { Scribble } from "./Scribble";
import { SplitButton } from "./SplitButton";
import { isPlaceholder } from "@/lib/placeholder";

/* ---------- Mosaic tiles (Talos's own tech "photos") ---------- */

const tiles = (L: { people: string; uptime: string }): React.ReactNode[] => [
  // 0 terminal
  <div key="t" className="flex h-full flex-col justify-center bg-graphite p-5 font-mono text-xs leading-[1.8] text-ash" dir="ltr">
    <div><span className="text-bronze-light">$</span> talos audit --all</div>
        <div className="text-signal">✓ SOC 2 controls pass</div>
  </div>,
  // 1 bronze shield
  <div key="s" className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_35%_30%,#E8B07A,#B8732E_55%,#6E3F12)] text-[#FFF6EA]"><Shield size={64} /></div>,
  // 2 uptime
  <div key="u" className="flex h-full flex-col justify-end gap-2 bg-graphite p-5">
    <div className="flex h-20 items-end gap-1.5">
      {[45, 70, 55, 85, 65, 95].map((h, i) => <div key={i} className={`flex-1 rounded-sm ${i % 2 ? "bg-volt" : "bg-volt-soft"}`} style={{ height: `${h}%` }} />)}
    </div>
    <div className="text-xs text-ash">{L.uptime}</div>
  </div>,
  // 3 chip
  <div key="c" className="flex h-full items-center justify-center bg-ink text-signal"><Chip size={64} /></div>,
  // 4 ISO
  <div key="i" className="flex h-full items-center justify-center bg-ink" dir="ltr">
    <div className="flex size-24 flex-col items-center justify-center rounded-full border-[3px] border-bronze text-bone">
      <span className="font-display text-base font-extrabold">ISO</span><span className="font-mono text-xs text-ash">27001</span>
    </div>
  </div>,
  // 5 cloud
  <div key="cl" className="flex h-full items-center justify-center bg-graphite text-volt-soft"><Cloud size={72} /></div>,
  // 6 24/7
  <div key="247" className="flex h-full items-center justify-center bg-ink" dir="ltr"><span className="relative font-display text-5xl font-black tracking-tight text-bone">24/7<span className="absolute inset-x-0 -bottom-2 h-1 rounded-full bg-marker" /></span></div>,
  // 7 SOC 2
  <div key="soc" className="flex h-full items-center justify-center bg-graphite" dir="ltr">
    <div className="flex size-24 flex-col items-center justify-center rounded-full border-2 border-bronze">
      <span className="font-display text-sm font-extrabold text-bronze-light">SOC 2</span><span className="font-mono text-xs text-ash">TYPE II</span>
    </div>
  </div>,
  // 8 node graph
  <div key="n" className="flex h-full items-center justify-center bg-ink p-4">
    <svg aria-hidden="true" viewBox="0 0 188 90" className="w-full max-w-44" fill="none" stroke="#2F5BFF" strokeWidth="1.6">
      <path d="M20 45 70 18M20 45l50 27M70 18l50 27M70 72l50-27M120 45l48-25M120 45l48 25M70 18v54" />
      <g fill="#0F1115" strokeWidth="2.4"><circle cx="20" cy="45" r="7" /><circle cx="70" cy="18" r="7" /><circle cx="70" cy="72" r="7" /><circle cx="168" cy="20" r="7" /><circle cx="168" cy="70" r="7" /></g>
      <circle cx="120" cy="45" r="10" fill="#B8732E" stroke="#B8732E" />
    </svg>
  </div>,
  // 9 lock
  <div key="l" className="flex h-full items-center justify-center bg-bronze-deep text-[#FFF6EA]"><Lock size={60} /></div>,
  // 10 800+
  <div key="800" className="flex h-full flex-col justify-end bg-ink p-5" dir="ltr">
    <span className="font-display text-5xl font-black tracking-tight text-bone">800<span className="text-bronze">+</span></span>
    <span className="mt-1 text-xs text-ash">{L.people}</span>
  </div>,
  // 11 k8s wheel
  <div key="k" className="flex h-full items-center justify-center bg-graphite text-bone [&_circle:nth-of-type(2)]:fill-bronze [&_circle:nth-of-type(2)]:stroke-bronze"><Wheel size={64} /></div>,
];

// 18 cells: 6 columns × 3 rows on desktop
const order = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 5, 3, 6, 1, 0, 4];

/* Real punched holes: the ticket is masked, so the mosaic shows through. */
const holeY = ["14%", "50%", "86%"];
const holeMask = ["var(--hole-x)", "calc(100% - var(--hole-x))"]
  .flatMap((x) => holeY.map((y) => `radial-gradient(circle var(--hole-r) at ${x} ${y}, transparent 97%, #000 100%)`))
  .join(", ");
const ticketMask: React.CSSProperties = { maskImage: holeMask, WebkitMaskImage: holeMask, maskComposite: "intersect", WebkitMaskComposite: "source-in" };

function TearLine({ side }: { side: "start" | "end" }) {
  const pos = side === "start" ? "start-10 sm:start-14" : "end-10 sm:end-14";
  return <div aria-hidden="true" className={`absolute inset-y-3 ${pos} border-s-2 border-dashed border-line`} />;
}

export function CtaTicket({ t, locale }: { t: Dict; locale: "en" | "ar" }) {
  const mosaic = tiles({ people: t.cta.mosaicPeople, uptime: t.cta.mosaicUptime });
  return (
    <section data-cta-ticket className="relative isolate overflow-hidden py-16 sm:py-24" aria-labelledby="cta-title">
      {/* Mosaic */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 grid grid-cols-3 grid-rows-4 gap-1.5 md:grid-cols-6 md:grid-rows-3">
        {order.map((tileIndex, i) => (
          <div key={i} className={`overflow-hidden ${i >= 12 ? "hidden md:block" : ""}`}>{mosaic[tileIndex]}</div>
        ))}
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-night/40" />

      {/* Ticket */}
      <div className="px-4 drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)] sm:px-10">
        <div
          style={ticketMask}
          className="relative mx-auto max-w-[780px] rounded-md bg-parchment px-13 py-14 text-center text-ink [--hole-r:9px] [--hole-x:19px] sm:px-24 sm:py-16 sm:[--hole-r:13px] sm:[--hole-x:28px]"
        >
          <TearLine side="start" />
          <TearLine side="end" />

          <p className="font-[family-name:var(--font-hand)] text-2xl font-bold text-bronze sm:text-3xl">{t.cta.eyebrow}</p>
          <h2 id="cta-title" className="font-display relative mx-auto mt-3 inline-block text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">
            {t.cta.title}
            <Scribble variant="underline" className="absolute -bottom-4 start-0 h-4 w-full text-marker" />
          </h2>
          <p className="mx-auto mt-9 max-w-md text-base leading-relaxed text-ink-2 sm:text-lg">{t.cta.body}</p>

          <div className="mt-9 flex justify-center">
            <SplitButton href={`/${locale}/contact`}>{t.cta.button}</SplitButton>
          </div>

          {!isPlaceholder(t.contactInfo.email) && (
            <p className="mt-6 text-sm text-muted">
              {t.cta.orEmail}{" "}
              <a href={`mailto:${t.contactInfo.email}`} className="font-medium text-ink underline decoration-bronze underline-offset-4 hover:decoration-ink">
                {t.contactInfo.email}
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
