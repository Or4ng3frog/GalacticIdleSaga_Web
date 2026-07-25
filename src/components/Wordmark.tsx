type WordmarkProps = {
  className?: string;
};

/** Compass-star brand mark + wordmark used in the header and footer. */
export function Wordmark({ className }: WordmarkProps) {
  return (
    <span className={`flex items-center gap-3 ${className ?? ""}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="shrink-0 text-cyan"
      >
        <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="1.3" opacity="0.5" />
        <path
          d="M16 2 18 14 30 16 18 18 16 30 14 18 2 16 14 14 16 2Z"
          fill="currentColor"
          opacity="0.9"
        />
        <circle cx="16" cy="16" r="2" fill="var(--color-gold)" />
      </svg>
      <span className="whitespace-nowrap font-display text-[0.8rem] font-bold tracking-[0.18em] text-ink sm:text-[0.95rem] sm:tracking-[0.32em]">
        GALACTIC IDLE SAGA
      </span>
    </span>
  );
}
