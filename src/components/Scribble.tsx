// Hand-drawn marker strokes (Talos's own shapes). Decorative only.
type V = "loop" | "underline" | "bolt" | "spark" | "arrow";

const paths: Record<V, { vb: string; d: string[]; w: number }> = {
  loop: { vb: "0 0 300 240", w: 9, d: ["M140 20c80-18 145 30 145 100s-70 112-145 104S20 170 28 110C35 60 85 25 150 22c48-2 92 20 108 48"] },
  underline: { vb: "0 0 800 60", w: 14, d: ["M10 30c120-12 300-18 470-14 110 3 210 8 310 0", "M30 50c170-8 350-10 520-6"] },
  bolt: { vb: "0 0 80 150", w: 9, d: ["M60 6 28 66l40-8-34 86"] },
  spark: { vb: "0 0 60 60", w: 7, d: ["M30 6v48M6 30h48M13 13l34 34M47 13 13 47"] },
  arrow: { vb: "0 0 160 90", w: 7, d: ["M8 70C40 20 90 10 140 30", "M118 12l24 18-26 14"] },
};

export function Scribble({ variant, className = "", animate = true }: { variant: V; className?: string; animate?: boolean }) {
  const p = paths[variant];
  return (
    <svg aria-hidden="true" viewBox={p.vb} fill="none" stroke="currentColor" strokeWidth={p.w} strokeLinecap="round" strokeLinejoin="round" className={`pointer-events-none ${className}`} preserveAspectRatio="none">
      {p.d.map((d, i) => (
        <path key={i} d={d} className={animate ? "scribble" : undefined} style={animate ? { animationDelay: `${0.25 * i + 0.2}s` } : undefined} />
      ))}
    </svg>
  );
}
