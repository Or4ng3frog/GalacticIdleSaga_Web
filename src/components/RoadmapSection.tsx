import { roadmap, roadmapHeading } from "@/data/siteContent";
import { SectionHeading } from "./SectionHeading";

// Distinct atmospheric wash per phase — CSS-only, no extra image assets.
const phaseScenes = [
  "radial-gradient(120% 120% at 20% 15%, rgba(67,212,255,0.22), transparent 60%), linear-gradient(160deg, #0a1730, #050a17)",
  "radial-gradient(120% 120% at 80% 20%, rgba(140,110,255,0.22), transparent 60%), linear-gradient(160deg, #10122e, #050a17)",
  "radial-gradient(120% 120% at 60% 80%, rgba(242,150,80,0.22), transparent 60%), linear-gradient(160deg, #1a1226, #050a17)",
];

export function RoadmapSection() {
  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-heading"
      className="relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="roadmap-heading">{roadmapHeading}</SectionHeading>

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {roadmap.map((item, i) => (
            <li key={item.phase}>
              <article
                className="group relative flex h-full min-h-[180px] flex-col justify-end overflow-hidden rounded-xl border border-[color:var(--border-gold)] p-6 transition-transform duration-300 hover:-translate-y-1"
                style={{ backgroundImage: phaseScenes[i] }}
              >
                {/* faint star specks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(1px_1px_at_20%_30%,#fff,transparent),radial-gradient(1px_1px_at_70%_20%,#cfe6ff,transparent),radial-gradient(1px_1px_at_45%_60%,#fff,transparent),radial-gradient(1px_1px_at_85%_50%,#bcd,transparent)]"
                />
                <span className="relative mb-auto inline-flex w-fit items-center rounded border border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)]/70 px-2.5 py-1 font-display text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-cyan">
                  {item.phase}
                </span>
                <h3 className="relative mt-6 font-display text-lg font-bold leading-snug text-ink">
                  {item.title}
                </h3>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
