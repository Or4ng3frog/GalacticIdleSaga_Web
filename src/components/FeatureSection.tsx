import { features, featuresHeading } from "@/data/siteContent";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

export function FeatureSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative -mt-10 pb-20 pt-20 sm:pb-24"
    >
      {/* Soft atmospheric transition down from the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(60%_120%_at_50%_0%,rgba(67,212,255,0.08),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="features-heading">{featuresHeading}</SectionHeading>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <li key={feature.title}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[color:var(--border-cyan)] bg-[color:var(--color-panel)]/60 p-5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[color:var(--border-cyan-strong)] hover:shadow-[0_0_32px_-14px_var(--color-cyan)]">
                {/* soft top glow on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -top-16 h-32 bg-[radial-gradient(60%_100%_at_50%_100%,rgba(67,212,255,0.14),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="relative mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full border border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)]/60 text-cyan shadow-[inset_0_0_18px_-6px_var(--color-cyan)] transition-shadow duration-300 group-hover:shadow-[inset_0_0_18px_-6px_var(--color-cyan),0_0_24px_-6px_var(--color-cyan)]">
                  <Icon name={feature.icon} className="h-8 w-8" />
                </span>
                <h3 className="font-sans text-[1.05rem] font-semibold leading-snug tracking-tight text-ink">
                  {feature.title}
                </h3>
                {/* gold accent underline */}
                <span
                  aria-hidden="true"
                  className="mt-1.5 block h-px w-8 bg-[color:var(--color-gold)]/70"
                />
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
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
