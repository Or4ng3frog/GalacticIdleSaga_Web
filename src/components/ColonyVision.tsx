import { vision } from "@/data/siteContent";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

const resources = [
  { label: "Metal", value: "2.34M", color: "#9fb4d6" },
  { label: "Crystal", value: "1.82M", color: "#5ad1ff" },
  { label: "Energy", value: "3.61M", color: "#f2c063" },
  { label: "Credits", value: "7.24M", color: "#8effc4" },
  { label: "Dark Matter", value: "562K", color: "#b98cff" },
];

const topBar = ["2.34M", "1.82M", "3.61M", "7.24M", "9,531"];

const buildingLabels = [
  { name: "Command Center", level: "Level 18", left: "40%", top: "26%" },
  { name: "Research Lab", level: "Level 16", left: "63%", top: "40%" },
  { name: "Power Plant", level: "Level 15", left: "18%", top: "58%" },
  { name: "Shipyard", level: "Level 17", left: "42%", top: "64%" },
  { name: "Crystal Mine", level: "Level 17", left: "72%", top: "70%" },
];

const bottomNav = ["Overview", "Buildings", "Heroes", "Squad", "Arena", "Store"];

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
          <ColonyMock />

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

/**
 * Stylized placeholder that reads like an in-game colony screenshot.
 * Easily swapped for a real capture later — replace the central scene block.
 */
function ColonyMock() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)] shadow-[0_0_60px_-24px_var(--color-cyan)]">
      {/* Top HUD bar */}
      <div className="flex items-center justify-between gap-3 border-b border-[color:var(--border-cyan)] bg-[color:var(--color-navy)]/70 px-3 py-2 sm:px-4">
        <span className="font-display text-[0.6rem] tracking-[0.2em] text-cyan sm:text-xs">
          COLONY OVERVIEW
        </span>
        <div className="flex items-center gap-2 sm:gap-3">
          {topBar.map((v, i) => (
            <span
              key={i}
              className="flex items-center gap-1 text-[0.6rem] text-ink-soft sm:text-xs"
            >
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: resources[i]?.color ?? "#5ad1ff" }}
              />
              {v}
            </span>
          ))}
          <span aria-hidden="true" className="text-muted">
            ✕
          </span>
        </div>
      </div>

      <div className="flex">
        {/* Left stat sidebar */}
        <aside className="hidden w-40 shrink-0 flex-col gap-3 border-r border-[color:var(--border-cyan)] bg-[color:var(--color-navy)]/50 p-3 sm:flex">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[color:var(--border-cyan)] text-cyan">
              <Icon name="hero" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[0.7rem] font-semibold text-ink">Commander</p>
              <p className="text-[0.6rem] text-muted">Level 42</p>
            </div>
          </div>

          <div className="rounded-md border border-[color:var(--border-cyan)] bg-[color:var(--color-abyss)]/60 p-2">
            <p className="text-[0.55rem] uppercase tracking-wider text-muted">Power</p>
            <p className="font-display text-sm text-gold">1,254,800</p>
          </div>

          <div>
            <p className="mb-1.5 text-[0.55rem] uppercase tracking-wider text-muted">
              Resources
            </p>
            <ul className="space-y-1.5">
              {resources.map((r) => (
                <li
                  key={r.label}
                  className="flex items-center justify-between text-[0.65rem]"
                >
                  <span className="flex items-center gap-1.5 text-ink-soft">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ background: r.color }}
                    />
                    {r.label}
                  </span>
                  <span className="text-muted">{r.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Central colony scene */}
        <div className="relative min-h-[220px] flex-1 overflow-hidden bg-[radial-gradient(120%_120%_at_60%_20%,#0d1f42,#050a17_70%)] sm:min-h-[300px]">
          {/* grid floor */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(67,212,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(67,212,255,0.14)_1px,transparent_1px)] [background-size:34px_34px] [mask-image:radial-gradient(120%_90%_at_55%_35%,#000,transparent_75%)]"
          />
          {/* glowing structures */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[30%] h-24 w-24 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(90,200,255,0.5),transparent_65%)] blur-md"
          />
          <div
            aria-hidden="true"
            className="absolute left-[70%] top-[62%] h-16 w-16 rounded-full bg-[radial-gradient(circle,rgba(242,192,99,0.35),transparent_65%)] blur-md"
          />
          <div
            aria-hidden="true"
            className="absolute left-[22%] top-[54%] h-16 w-16 rounded-full bg-[radial-gradient(circle,rgba(63,125,255,0.4),transparent_65%)] blur-md"
          />

          {/* building labels */}
          {buildingLabels.map((b) => (
            <span
              key={b.name}
              className="absolute -translate-x-1/2 whitespace-nowrap rounded border border-[color:var(--border-cyan)] bg-[color:var(--color-abyss)]/80 px-1.5 py-0.5 text-[0.55rem] leading-tight text-ink-soft backdrop-blur-sm sm:text-[0.6rem]"
              style={{ left: b.left, top: b.top }}
            >
              {b.name}
              <span className="block text-[0.5rem] text-cyan">{b.level}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Bottom nav */}
      <div className="flex items-stretch justify-between border-t border-[color:var(--border-cyan)] bg-[color:var(--color-navy)]/70">
        {bottomNav.map((item, i) => (
          <span
            key={item}
            className={`flex-1 py-2 text-center text-[0.55rem] tracking-wide sm:text-[0.65rem] ${
              i === 0
                ? "border-t-2 border-[color:var(--color-gold)] text-gold"
                : "text-muted"
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
