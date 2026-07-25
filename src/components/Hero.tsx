import { hero } from "@/data/siteContent";
import { AnalyticsEvent } from "@/lib/analytics";
import { Icon } from "./Icon";
import { HeroVisual } from "./HeroVisual";
import { TrackedLink } from "./analytics/TrackedLink";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden"
    >
      <HeroVisual />

      {/* Soft transition into the next section */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-b from-transparent to-[color:var(--color-space)]"
      />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 pb-20 pt-28 sm:px-8 lg:pt-24">
        <div className="w-full sm:max-w-xl lg:max-w-2xl">
          <p
            className="reveal section-heading text-xs text-cyan sm:text-sm"
            style={{ letterSpacing: "0.28em", ["--reveal-delay" as string]: "0ms" }}
          >
            {hero.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="reveal mt-5 font-display font-bold leading-[1.08] text-ink [font-size:clamp(1.65rem,6vw,3.5rem)]"
            style={{ ["--reveal-delay" as string]: "120ms" }}
          >
            {hero.headlineLines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p
            className="reveal mt-6 max-w-full text-base text-ink-soft sm:max-w-xl sm:text-lg"
            style={{ ["--reveal-delay" as string]: "260ms" }}
          >
            {hero.subheadline}
          </p>

          <div
            className="reveal mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            style={{ ["--reveal-delay" as string]: "400ms" }}
          >
            <TrackedLink
              href={hero.primaryCta.href}
              event={AnalyticsEvent.earlyUpdatesClick}
              eventParams={{ location: "hero" }}
              className="inline-flex items-center justify-center rounded-md bg-gradient-to-b from-[color:var(--color-blue)] to-[#2c5fe0] px-7 py-3.5 text-base font-semibold text-white shadow-[0_0_30px_-8px_var(--color-blue)] transition-transform hover:-translate-y-0.5 hover:shadow-[0_0_38px_-6px_var(--color-blue)]"
            >
              {hero.primaryCta.label}
            </TrackedLink>
            <TrackedLink
              href={hero.secondaryCta.href}
              event={AnalyticsEvent.exploreVisionClick}
              eventParams={{ location: "hero" }}
              className="inline-flex items-center justify-center rounded-md border border-[color:var(--border-cyan-strong)] bg-white/[0.03] px-7 py-3.5 text-base font-semibold text-ink backdrop-blur-sm transition-colors hover:border-[color:var(--color-cyan)] hover:text-cyan"
            >
              {hero.secondaryCta.label}
            </TrackedLink>
          </div>

          <ul
            className="reveal mt-8 flex flex-wrap gap-2 lg:flex-nowrap"
            style={{ ["--reveal-delay" as string]: "540ms" }}
          >
            {hero.chips.map((chip) => (
              <li
                key={chip.label}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[color:var(--border-cyan)] bg-[color:var(--color-panel)]/50 px-3 py-1.5 text-xs font-medium text-ink-soft backdrop-blur-sm sm:text-[0.8rem]"
              >
                <Icon name={chip.icon} className="h-3.5 w-3.5 shrink-0 text-cyan" />
                {chip.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
