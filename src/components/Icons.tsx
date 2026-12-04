// Inline stroke icons. Decorative unless a label is passed.
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };
const base = (size = 24) => ({ width: size, height: size, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true });

export const Shield = ({ size, ...p }: P) => (<svg viewBox="0 0 22 24" {...base(size)} {...p}><path d="M11 1.5 20 5v7c0 5.5-4 9.2-9 10.5C6 21.2 2 17.5 2 12V5z" /></svg>);
export const ArrowUpRight = ({ size = 16, ...p }: P) => (<svg viewBox="0 0 14 14" {...base(size)} {...p} className={`rtl:-scale-x-100 ${p.className ?? ""}`}><path d="M3 11 11 3M5 3h6v6" /></svg>);
export const ArrowDown = ({ size = 16, ...p }: P) => (<svg viewBox="0 0 14 14" {...base(size)} {...p}><path d="M7 2v10M3 8l4 4 4-4" /></svg>);
export const Plus = ({ size = 20, ...p }: P) => (<svg viewBox="0 0 20 20" {...base(size)} {...p}><path d="M10 4v12M4 10h12" /></svg>);
export const Check = ({ size = 18, ...p }: P) => (<svg viewBox="0 0 20 20" {...base(size)} {...p}><path d="m4 10 4 4 8-9" /></svg>);
export const Menu = ({ size = 22, ...p }: P) => (<svg viewBox="0 0 24 24" {...base(size)} {...p}><path d="M4 8h16M4 16h16" /></svg>);
export const Close = ({ size = 22, ...p }: P) => (<svg viewBox="0 0 24 24" {...base(size)} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>);

export const Chip = ({ size = 48, ...p }: P) => (<svg viewBox="0 0 48 48" {...base(size)} strokeWidth={2.2} {...p}><rect x="12" y="12" width="24" height="24" rx="4" /><rect x="19" y="19" width="10" height="10" rx="2" fill="currentColor" /><path d="M18 6v6M24 6v6M30 6v6M18 36v6M24 36v6M30 36v6M6 18h6M6 24h6M6 30h6M36 18h6M36 24h6M36 30h6" /></svg>);
export const Cloud = ({ size = 40, ...p }: P) => (<svg viewBox="0 0 46 32" {...base(size)} strokeWidth={2.4} {...p}><path d="M12 28h24a9 9 0 0 0 1-18A12 12 0 0 0 14 9a10 10 0 0 0-2 19z" /></svg>);
export const Lock = ({ size = 48, ...p }: P) => (<svg viewBox="0 0 24 24" {...base(size)} {...p}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /><circle cx="12" cy="16" r="1.4" fill="currentColor" /></svg>);
export const Wheel = ({ size = 56, ...p }: P) => (<svg viewBox="0 0 64 64" {...base(size)} strokeWidth={2.4} {...p}><circle cx="32" cy="32" r="22" /><circle cx="32" cy="32" r="6" fill="currentColor" /><path d="M32 10v16M32 38v16M10 32h16M38 32h16M16.4 16.4l11.3 11.3M36.3 36.3l11.3 11.3M47.6 16.4 36.3 27.7M27.7 36.3 16.4 47.6" /></svg>);
export const Spark = ({ size = 24, ...p }: P) => (<svg viewBox="0 0 24 24" {...base(size)} strokeWidth={2.6} {...p}><path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" /></svg>);
export const Bolt = ({ size = 24, ...p }: P) => (<svg viewBox="0 0 24 24" {...base(size)} {...p}><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>);
export const Code = ({ size = 24, ...p }: P) => (<svg viewBox="0 0 24 24" {...base(size)} {...p}><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>);
export const Data = ({ size = 24, ...p }: P) => (<svg viewBox="0 0 24 24" {...base(size)} {...p}><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></svg>);

export const serviceIcon = {
  "ai-automation": Bolt,
  "ai-data": Data,
  "cloud-devops": Cloud,
  "app-development": Code,
  cybersecurity: Shield,
} as const;
