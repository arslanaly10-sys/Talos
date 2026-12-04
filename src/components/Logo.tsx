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
