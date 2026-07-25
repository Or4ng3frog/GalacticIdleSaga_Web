import Image from "next/image";
import { vision } from "@/data/siteContent";
import { SectionHeading } from "./SectionHeading";

export function ColonyVision() {
  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      className="relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="vision-heading">{vision.heading}</SectionHeading>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          {/* In-game showcase screenshot in a premium frame */}
          <figure className="relative overflow-hidden rounded-xl border border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)] shadow-[0_0_70px_-26px_var(--color-cyan)]">
            <Image
              src="/images/colony-vision-screenshot.png"
              alt="In-game colony overview: a secure space colony with resource readouts, building levels, and command navigation."
              width={1586}
              height={992}
              sizes="(min-width: 1024px) 640px, (min-width: 640px) 90vw, 100vw"
              className="h-auto w-full"
            />
            {/* subtle inner ring for a crisp framed edge */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-[color:var(--border-cyan)]"
            />
          </figure>

          <div>
            <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {vision.title}
            </h3>
            <span
              aria-hidden="true"
              className="mt-4 block h-0.5 w-16 bg-[color:var(--color-gold)]"
            />
            <p className="mt-6 text-base leading-relaxed text-ink-soft sm:text-lg">
              {vision.body}
            </p>
            <ul className="mt-7 grid grid-cols-2 gap-3">
              {vision.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 text-sm text-muted"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-cyan shadow-[0_0_8px_var(--color-cyan)]"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
