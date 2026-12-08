export function LogoMark({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <span className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl ${dark ? "bg-bronze" : "bg-ink"} ${className}`}>
      <svg aria-hidden="true" width="22" height="24" viewBox="0 0 22 24" fill="none" stroke={dark ? "#0F1115" : "#D08A3E"} strokeWidth="2.4" strokeLinejoin="round">
        <path d="M11 1.5 20 5v7c0 5.5-4 9.2-9 10.5C6 21.2 2 17.5 2 12V5z" />
        <path d="M6.5 8h9M11 8v9" />
      </svg>
    </span>
  );
}

/**
 * The Talos wordmark: monoline letters, the A drawn as a crossbar-less Λ.
 * Strokes use currentColor, so the text colour of the parent sets it.
 */
export function Wordmark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 246 49"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      <g transform="translate(3 3)">
        <path d="M0 3 H36 M18 3 V43" />
        <path d="M50 43 L68 3 L86 43" />
        <path d="M103 0 V40 H133" />
        <rect x="149" y="3" width="38" height="37" rx="18.5" />
        <path d="M237 9 C233 5 228 3 220 3 C210 3 204 7 204 13.5 C204 20 210 22 220 22.5 C231 23 237 25.5 237 32 C237 38.5 230 40 220 40 C212 40 205 38 201 34" />
      </g>
    </svg>
  );
}
