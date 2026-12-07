import Link from "next/link";
import type { ReactNode } from "react";

/*
 * Split pill button, after the Jemini CTA on cta.gallery: a label pill and a
 * separate icon pill (arrow + spark) that read as one control. It is a single
 * link or button, so the whole shape is one hit area and one tab stop.
 *
 * Motion follows interfaces.dev (better-motion / better-ui):
 * - press scales to 0.96 over 150ms ease-out, never when disabled;
 * - hover styles only apply on hover-capable devices (Tailwind 4 default);
 * - the arrow slide is gated behind motion-safe, colour changes are not;
 * - icon pill gets 2px less padding on the outer side (optical alignment).
 */

type Tone = "bronze" | "ink" | "outline" | "outline-light";

const tones: Record<Tone, string> = {
  bronze: "border-bronze-deep bg-bronze-deep text-white group-hover:border-ink group-hover:bg-ink",
  ink: "border-ink bg-ink text-white group-hover:border-bronze-deep group-hover:bg-bronze-deep",
  outline: "border-ink text-ink group-hover:bg-ink group-hover:text-white",
  "outline-light": "border-bone/70 text-bone group-hover:border-bone group-hover:bg-bone group-hover:text-ink",
};

const pill = "flex h-13 items-center rounded-full border-2 transition-colors duration-150 ease-out";

function Spark() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="15"
      height="15"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      className="transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] motion-safe:group-hover:rotate-90"
    >
      <path d="M8 1.5v13M1.5 8h13M3.4 3.4l9.2 9.2M12.6 3.4l-9.2 9.2" />
    </svg>
  );
}

function Arrow({ dir }: { dir: "up-right" | "down" }) {
  const path = dir === "down" ? "M7 2v10M3 8l4 4 4-4" : "M3 11 11 3M5 3h6v6";
  // exit/enter offsets: diagonal for up-right (mirrored in RTL), vertical for down
  const out =
    dir === "down"
      ? "motion-safe:group-hover:translate-y-4"
      : "motion-safe:group-hover:translate-x-4 motion-safe:group-hover:-translate-y-4 rtl:motion-safe:group-hover:-translate-x-4";
  const inn =
    dir === "down"
      ? "-translate-y-4"
      : "-translate-x-4 translate-y-4 rtl:translate-x-4";
  const svg = (cls: string) => (
    <svg
      viewBox="0 0 14 14"
      width="16"
      height="16"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${dir === "up-right" ? "rtl:-scale-x-100" : ""} ${cls}`}
    >
      <path d={path} />
    </svg>
  );
  return (
    <span className="relative block size-4 overflow-hidden">
      <span className={`absolute inset-0 transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${out}`}>{svg("")}</span>
      <span
        className={`absolute inset-0 hidden transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] motion-safe:block ${inn} group-hover:translate-0 rtl:group-hover:translate-0`}
      >
        {svg("")}
      </span>
    </span>
  );
}

type Common = {
  children: ReactNode;
  tone?: Tone;
  icon?: "up-right" | "down";
  size?: "md" | "lg";
  className?: string;
};

type AsLink = Common & { href: string; type?: never; disabled?: never; /** A file to save (e.g. a PDF): a plain link with the download attribute. */ download?: boolean };
type AsButton = Common & { href?: never; type: "submit" | "button"; disabled?: boolean };

export function SplitButton(props: AsLink | AsButton) {
  const { children, tone = "bronze", icon = "up-right", size = "md", className = "" } = props;
  const h = size === "lg" ? "h-14" : "h-13";
  const root = `group inline-flex items-center gap-0.5 rounded-full font-semibold transition-[scale] duration-150 ease-out [-webkit-tap-highlight-color:transparent] ${className}`;

  // The split pill with the spark is the signature of the primary (bronze) action only.
  // Every other tone is one pill with the arrow inside, so it never reads as two buttons.
  const inner = tone === "bronze" ? (
    <>
      <span className={`${pill} ${h} ${tones[tone]} px-6 whitespace-nowrap`}>{children}</span>
      <span className={`${pill} ${h} ${tones[tone]} gap-2 ps-4 pe-3.5`}>
        <Arrow dir={icon} />
        <Spark />
      </span>
    </>
  ) : (
    <span className={`${pill} ${h} ${tones[tone]} gap-3 ps-6 pe-5 whitespace-nowrap`}>
      {children}
      <Arrow dir={icon} />
    </span>
  );

  if (props.href !== undefined && props.download) {
    return (
      <a href={props.href} download className={`${root} active:scale-[0.96]`}>
        {inner}
      </a>
    );
  }
  if (props.href !== undefined) {
    return (
      <Link href={props.href} className={`${root} active:scale-[0.96]`}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={props.type} disabled={props.disabled} className={`${root} enabled:active:scale-[0.96] disabled:opacity-60`}>
      {inner}
    </button>
  );
}
