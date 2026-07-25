type BrandMarkProps = {
  className?: string;
  title?: string;
};

/**
 * Galactic Idle Saga brand mark — a geometric recreation of the source signet:
 * four tapered compass spikes, concentric orbital rings, and a glowing cyan core.
 * Clean, dark-background friendly, and recognizable down to favicon sizes.
 *
 * Rendered inline (rather than as an <img>) so it stays crisp, inherits layout,
 * and needs no extra network request in the header/footer.
 */
export function BrandMark({ className, title }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <radialGradient id="gisCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e6fcff" />
          <stop offset="35%" stopColor="#5fe0ff" />
          <stop offset="72%" stopColor="#159fd8" />
          <stop offset="100%" stopColor="#0a3a55" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gisSpike" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4f9ff" />
          <stop offset="55%" stopColor="#c2d6e8" />
          <stop offset="100%" stopColor="#6f93ad" />
        </linearGradient>
      </defs>

      {/* orbital rings */}
      <circle cx="32" cy="32" r="21" fill="none" stroke="#43d4ff" strokeOpacity="0.5" strokeWidth="1.4" />
      <circle cx="32" cy="32" r="15.5" fill="none" stroke="#9fd8ff" strokeOpacity="0.7" strokeWidth="1" />

      {/* compass spikes (N / E / S / W) */}
      <g fill="url(#gisSpike)">
        <path d="M32 3.5 L34.6 25 L32 30.5 L29.4 25 Z" />
        <path d="M32 3.5 L34.6 25 L32 30.5 L29.4 25 Z" transform="rotate(90 32 32)" />
        <path d="M32 3.5 L34.6 25 L32 30.5 L29.4 25 Z" transform="rotate(180 32 32)" />
        <path d="M32 3.5 L34.6 25 L32 30.5 L29.4 25 Z" transform="rotate(270 32 32)" />
      </g>

      {/* glowing core */}
      <circle cx="32" cy="32" r="9" fill="url(#gisCore)" />
      <circle cx="32" cy="32" r="4.1" fill="#eafcff" />
    </svg>
  );
}
