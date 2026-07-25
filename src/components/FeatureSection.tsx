import { features, featuresHeading } from "@/data/siteContent";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

export function FeatureSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="features-heading">{featuresHeading}</SectionHeading>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <li key={feature.title}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[color:var(--border-cyan)] bg-[color:var(--color-panel)]/60 p-6 transition-colors duration-300 hover:border-[color:var(--border-cyan-strong)]">
                {/* soft top glow on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -top-16 h-32 bg-[radial-gradient(60%_100%_at_50%_100%,rgba(67,212,255,0.14),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="relative mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full border border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)]/60 text-cyan shadow-[inset_0_0_18px_-6px_var(--color-cyan)]">
                  <Icon name={feature.icon} className="h-7 w-7" />
                </span>
                <h3 className="font-display text-base font-semibold tracking-wide text-ink">
                  {feature.title}
                </h3>
                {/* gold accent underline */}
                <span
                  aria-hidden="true"
                  className="mt-2 block h-px w-10 bg-[color:var(--color-gold)]/70"
                />
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
