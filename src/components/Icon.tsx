import type { IconName } from "@/data/siteContent";

type IconProps = {
  name: IconName;
  className?: string;
};

/**
 * Lightweight inline-SVG icon set. Thin cyan line work matches the
 * futuristic, technical look of the reference. Icons are decorative,
 * so callers pass `aria-hidden` context via the surrounding markup.
 */
export function Icon({ name, className }: IconProps) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
  };

  switch (name) {
    case "colony":
      return (
        <svg {...common}>
          <path d="M12 3 8 6v15h8V6l-4-3Z" />
          <path d="M8 21H4v-8l4-2M16 21h4v-8l-4-2" />
          <path d="M12 9v0M12 13v0M12 17v0" />
        </svg>
      );
    case "hero":
      return (
        <svg {...common}>
          <path d="M12 3c3 0 5 2 5 5v3a5 5 0 0 1-10 0V8c0-3 2-5 5-5Z" />
          <path d="M9 10h.01M15 10h.01M8 14c1.2 1.2 2.6 1.8 4 1.8s2.8-.6 4-1.8" />
          <path d="M5 21c1-3 4-4 7-4s6 1 7 4" />
        </svg>
      );
    case "team":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <circle cx="17" cy="9" r="2.2" />
          <path d="M4 20c0-3 2.5-5 5-5s5 2 5 5" />
          <path d="M15 20c0-2 .8-3.4 2-4 1.6-.2 3 1.2 3 4" />
        </svg>
      );
    case "arena":
      return (
        <svg {...common}>
          <path d="m5 5 6 6M5 5v3M5 5h3M14 11l4-4M18 7V4M18 7h3" />
          <path d="m3 21 5-5M21 21l-5-5M11 13l-1.5 1.5M14.5 9.5 13 11" />
        </svg>
      );
    case "resource":
      return (
        <svg {...common}>
          <path d="M12 3 6 7l6 4 6-4-6-4Z" />
          <path d="m6 7 6 4 6-4M6 13l6 4 6-4M6 10l6 4 6-4" />
        </svg>
      );
    case "building":
      return (
        <svg {...common}>
          <path d="M4 21V9l5-3 5 3v12" />
          <path d="M14 21V12l4-2.5 2 1.2V21" />
          <path d="M7 12h.01M11 12h.01M7 16h.01M11 16h.01" />
          <path d="M3 21h18" />
        </svg>
      );
    case "battle":
      return (
        <svg {...common}>
          <path d="M14.5 3.5 20 9l-2 2-5.5-5.5 2-2Z" />
          <path d="m12.5 7.5-8 8L4 20l4.5-.5 8-8" />
          <path d="M4 4l4 1 1 4M18 15l1 4-4-1" />
        </svg>
      );
    default:
      return null;
  }
}
