"use client";
import { useEffect, useRef, type ReactNode } from "react";

/*
 * The hero's "living system": the Talos shield drawn as a network of nodes.
 * Nodes fly in and assemble, then data pulses travel along the edges and a scan ring
 * sweeps out from the centre. Decorative only (aria-hidden); the headline carries the meaning.
 * Reduced motion: one still, fully assembled frame. Paused when off-screen or in a hidden tab.
 */

type Node = { x: number; y: number; sx: number; sy: number; delay: number; kind: 0 | 1 | 2; phase: number };
type Edge = [number, number, 0 | 1 | 2];

const BRONZE = "184,115,46";
const BRONZE_LIGHT = "232,176,122";
const BONE = "242,239,232";
const SIGNAL = "63,224,208";

/** Deterministic random numbers, so server and client builds draw the same shield. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

/** Shield outline in unit space (0–1), as a closed polygon. */
function shieldPoint(t: number): [number, number] {
  // Walk clockwise from the top centre: top edge, right side, curve to the tip, then mirror.
  const right: [number, number][] = [[0.5, 0.05], [0.7, 0.12], [0.88, 0.19], [0.88, 0.36], [0.87, 0.52], [0.8, 0.67], [0.68, 0.8], [0.5, 0.94]];
  const left = right.slice(1, -1).reverse().map(([x, y]) => [1 - x, y] as [number, number]);
  const pts = [...right, ...left];
  const n = pts.length;
  const f = t * n;
  const i = Math.floor(f) % n;
  const k = f - Math.floor(f);
  const a = pts[i], b = pts[(i + 1) % n];
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
}

function inside(x: number, y: number) {
  // Ray cast against a sampled outline.
  let c = false;
  const N = 64;
  for (let i = 0, j = N - 1; i < N; j = i++) {
    const [xi, yi] = shieldPoint(i / N), [xj, yj] = shieldPoint(j / N);
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

function build() {
  const r = rng(7);
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  const scatter = () => {
    const a = r() * Math.PI * 2, d = 0.55 + r() * 0.5;
    return [0.5 + Math.cos(a) * d, 0.5 + Math.sin(a) * d] as const;
  };
  const add = (x: number, y: number, kind: 0 | 1 | 2) => {
    const [sx, sy] = scatter();
    nodes.push({ x, y, sx, sy, delay: r() * 0.55, kind, phase: r() * Math.PI * 2 });
    return nodes.length - 1;
  };
  // Outline (kind 0)
  const OUT = 34;
  const outline = Array.from({ length: OUT }, (_, i) => add(...shieldPoint(i / OUT), 0));
  outline.forEach((n, i) => edges.push([n, outline[(i + 1) % OUT], 0]));
  // The T (kind 1)
  const bar = Array.from({ length: 7 }, (_, i) => add(0.3 + (0.4 * i) / 6, 0.34, 1));
  bar.slice(1).forEach((n, i) => edges.push([bar[i], n, 1]));
  const stem = [bar[3], ...Array.from({ length: 5 }, (_, i) => add(0.5, 0.34 + (0.38 * (i + 1)) / 5, 1))];
  stem.slice(1).forEach((n, i) => edges.push([stem[i], n, 1]));
  // Interior mesh (kind 2): points inside the shield, linked to their nearest neighbours.
  const mesh: number[] = [];
  while (mesh.length < 26) {
    const x = 0.14 + r() * 0.72, y = 0.12 + r() * 0.78;
    if (!inside(x, y)) continue;
    if (nodes.some((n) => Math.hypot(n.x - x, n.y - y) < 0.07)) continue;
    mesh.push(add(x, y, 2));
  }
  for (const m of mesh) {
    const near = nodes
      .map((n, j) => [j, Math.hypot(n.x - nodes[m].x, n.y - nodes[m].y)] as const)
      .filter(([j]) => j !== m)
      .sort((a, b) => a[1] - b[1])
      .slice(0, 3);
    for (const [j, d] of near) if (d < 0.2 && !edges.some(([a, b]) => (a === m && b === j) || (a === j && b === m))) edges.push([m, j, 2]);
  }
  return { nodes, edges };
}

const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

export function HeroVisual({ children }: { children?: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current!, box = wrap.current!;
    const ctx = el.getContext("2d")!;
    const { nodes, edges } = build();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true, start = performance.now();
    type Packet = { e: number; t0: number; dur: number; rev: boolean; color: string };
    let packets: Packet[] = [];

    const resize = () => {
      const r = el.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      el.width = Math.round(w * dpr); el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(1e6);
    };

    // Map unit space into the canvas, keeping the shield square and centred.
    const map = (x: number, y: number) => {
      const s = Math.min(w, h) * 0.92;
      return [(w - s) / 2 + x * s, (h - s) / 2 + y * s] as const;
    };

    const pos = (n: Node, t: number) => {
      const k = ease((t - 200 - n.delay * 900) / 1300);
      const breathe = t > 2400 ? Math.sin(t / 900 + n.phase) * 0.004 : 0;
      return map(n.sx + (n.x - n.sx) * k + breathe, n.sy + (n.y - n.sy) * k + breathe * 0.6);
    };

    function draw(t: number) {
      ctx.clearRect(0, 0, w, h);
      const P = nodes.map((n) => pos(n, t));
      const settled = ease((t - 900) / 1200);
      const [cx, cy] = map(0.5, 0.5);
      const unit = Math.min(w, h) * 0.92;

      // Soft core glow
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, unit * 0.55);
      g.addColorStop(0, `rgba(${BRONZE},${0.16 * settled})`);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Scan ring every 3.6s once assembled
      if (!reduce && t > 2200) {
        const p = ((t - 2200) % 3600) / 3600;
        ctx.beginPath();
        ctx.arc(cx, cy, unit * (0.08 + p * 0.6), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${BRONZE_LIGHT},${0.22 * (1 - p)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Edges
      for (const [a, b, kind] of edges) {
        const alpha = kind === 2 ? 0.13 : kind === 1 ? 0.85 : 0.55;
        const color = kind === 1 ? BRONZE_LIGHT : kind === 0 ? BRONZE : BONE;
        ctx.beginPath();
        ctx.moveTo(P[a][0], P[a][1]);
        ctx.lineTo(P[b][0], P[b][1]);
        ctx.strokeStyle = `rgba(${color},${alpha * settled})`;
        ctx.lineWidth = kind === 1 ? 2.4 : kind === 0 ? 1.6 : 1;
        ctx.stroke();
      }

      // Packets travelling along edges
      if (!reduce && t > 2000) {
        if (packets.length < 9 && Math.random() < 0.08) {
          const e = Math.floor(Math.random() * edges.length);
          packets.push({ e, t0: t, dur: 700 + Math.random() * 900, rev: Math.random() < 0.5, color: edges[e][2] === 2 ? SIGNAL : BRONZE_LIGHT });
        }
        packets = packets.filter((p) => t - p.t0 < p.dur);
        for (const p of packets) {
          const [a, b] = edges[p.e];
          let k = (t - p.t0) / p.dur;
          if (p.rev) k = 1 - k;
          const x = P[a][0] + (P[b][0] - P[a][0]) * k, y = P[a][1] + (P[b][1] - P[a][1]) * k;
          const halo = ctx.createRadialGradient(x, y, 0, x, y, 10);
          halo.addColorStop(0, `rgba(${p.color},0.9)`);
          halo.addColorStop(1, `rgba(${p.color},0)`);
          ctx.fillStyle = halo;
          ctx.fillRect(x - 10, y - 10, 20, 20);
        }
      }

      // Nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const appear = ease((t - 150 - n.delay * 900) / 500);
        const r = n.kind === 1 ? 3.2 : n.kind === 0 ? 2.4 : 1.8;
        ctx.beginPath();
        ctx.arc(P[i][0], P[i][1], r, 0, Math.PI * 2);
        ctx.fillStyle = n.kind === 2 ? `rgba(${BONE},${0.55 * appear})` : `rgba(${n.kind === 1 ? BRONZE_LIGHT : BRONZE},${appear})`;
        ctx.fill();
      }
    }

    const loop = (now: number) => {
      draw(now - start);
      raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const resume = () => { if (!raf && visible && !document.hidden && !reduce) raf = requestAnimationFrame(loop); };

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; resume(); });
    io.observe(el);
    document.addEventListener("visibilitychange", resume);
    if (reduce) draw(1e6);
    else {
      draw(0);
      const go = () => { start = performance.now(); raf = requestAnimationFrame(loop); };
      const idle = (cb: () => void) => (typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(cb, { timeout: 600 }) : setTimeout(cb, 200));
      if (document.readyState === "complete") idle(go);
      else window.addEventListener("load", () => idle(go), { once: true });
    }

    // Cursor parallax for the whole visual (chips move further than the shield).
    const section = box.closest("section");
    const onMove = (e: PointerEvent) => {
      if (reduce || e.pointerType !== "mouse") return;
      const r = section!.getBoundingClientRect();
      box.style.setProperty("--mx", String(((e.clientX - r.left) / r.width - 0.5) * 2));
      box.style.setProperty("--my", String(((e.clientY - r.top) / r.height - 0.5) * 2));
    };
    section?.addEventListener("pointermove", onMove);
    // Scroll drift: --sy counts in scrolled pixels (capped), the depth factor turns it into motion.
    const onScroll = () => { if (!reduce) box.style.setProperty("--sy", String(Math.min(window.scrollY, 900) / 900)); };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", resume);
      section?.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={wrap} aria-hidden="true" className="hero-visual relative mx-auto aspect-square w-full max-w-[600px]">
      <canvas ref={canvas} className="hero-depth absolute inset-0 size-full [--depth:10px]" />
      {children}
    </div>
  );
}
