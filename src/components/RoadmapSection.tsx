import Image from "next/image";
import { roadmap, roadmapHeading } from "@/data/siteContent";
import { SectionHeading } from "./SectionHeading";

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
          {roadmap.map((item) => (
            <li key={item.phase}>
              <article className="group relative flex h-full min-h-[240px] flex-col justify-end overflow-hidden rounded-xl border border-[color:var(--border-gold)] p-6 transition-transform duration-300 hover:-translate-y-1">
                {/* Phase background artwork */}
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover object-[60%_center] transition-transform duration-500 group-hover:scale-105"
                />
                {/* Dark overlay for text legibility (bottom-weighted) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:var(--color-abyss)] via-[color:var(--color-abyss)]/55 to-[color:var(--color-abyss)]/15"
                />
                {/* Cyan framing accent on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-transparent transition-colors duration-300 group-hover:ring-[color:var(--border-cyan-strong)]"
                />
                <span className="relative mb-auto inline-flex w-fit items-center rounded border border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)]/70 px-2.5 py-1 font-display text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-cyan backdrop-blur-sm">
                  {item.phase}
                </span>
                <h3 className="relative mt-6 font-sans text-lg font-semibold leading-snug tracking-tight text-ink drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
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
