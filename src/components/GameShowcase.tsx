import Image from "next/image";
import { showcase } from "@/data/siteContent";
import { SectionHeading } from "./SectionHeading";

/** Real screenshots from the current development build, never concept art. */
export function GameShowcase() {
  return (
    <section
      id="gameplay"
      aria-labelledby="gameplay-heading"
      className="relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="gameplay-heading">{showcase.heading}</SectionHeading>
        <p className="mx-auto mt-5 max-w-2xl text-center text-base text-ink-soft sm:text-lg">
          {showcase.body}
        </p>

        <ul
          tabIndex={0}
          aria-label="Game screenshots"
          className="-mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {showcase.shots.map((shot) => (
            <li
              key={shot.title}
              className="w-[72vw] max-w-[290px] shrink-0 snap-center lg:w-auto lg:max-w-none"
            >
              <figure>
                <div className="overflow-hidden rounded-[1.6rem] border border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)] p-1.5 shadow-[0_0_60px_-26px_var(--color-cyan)]">
                  <Image
                    src={shot.image}
                    alt={shot.alt}
                    width={804}
                    height={1608}
                    sizes="(min-width: 1280px) 290px, (min-width: 1024px) 23vw, 290px"
                    className="h-auto w-full rounded-[1.25rem]"
                  />
                </div>
                <figcaption className="mt-4">
                  <h3 className="text-lg font-semibold leading-snug text-ink">
                    {shot.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {shot.text}
                  </p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
