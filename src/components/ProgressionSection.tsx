import {
  progressionCaption,
  progressionHeading,
  progressionSteps,
} from "@/data/siteContent";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

export function ProgressionSection() {
  return (
    <section
      id="progression"
      aria-labelledby="progression-heading"
      className="relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="progression-heading">
          {progressionHeading}
        </SectionHeading>

        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-4">
          {/* Desktop connecting line */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-[color:var(--border-cyan-strong)] to-transparent md:block"
          />
          {progressionSteps.map((step) => (
            <li
              key={step.index}
              className="relative flex flex-col items-center text-center"
            >
              <span
                aria-hidden="true"
                className="mb-3 font-display text-sm font-bold tracking-widest text-gold"
              >
                {step.index}
              </span>
              <span className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-full border border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)] text-cyan shadow-[0_0_24px_-8px_var(--color-cyan)]">
                <Icon name={step.icon} className="h-8 w-8" />
                {/* gold marker dot */}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[calc(0.5rem+1px)] left-1/2 hidden h-2 w-2 -translate-x-1/2 rounded-full bg-[color:var(--color-gold)] shadow-[0_0_8px_var(--color-gold)] md:block"
                />
              </span>
              <h3 className="mt-4 font-display text-sm font-semibold tracking-wide text-ink sm:text-base">
                {step.title}
              </h3>
            </li>
          ))}
        </ol>

        <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-muted sm:text-base">
          {progressionCaption}
        </p>
      </div>
    </section>
  );
}
