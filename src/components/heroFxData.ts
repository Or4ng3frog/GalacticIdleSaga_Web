/**
 * Deterministic decorative data for the hero "Living Galaxy" effect.
 *
 * All positions are computed once at module load with a seeded PRNG, so the
 * server and client render byte-identical markup — no hydration mismatch,
 * and no `Math.random()` at render time.
 */

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Star = {
  left: number; // %
  top: number; // %
  size: number; // px
  minOpacity: number;
  maxOpacity: number;
  twinkleDuration: number; // s
  twinkleDelay: number; // s
  driftDuration: number; // s
};

function buildStars(count: number, seed: number): Star[] {
  const rand = mulberry32(seed);
  const stars: Star[] = [];
  for (let i = 0; i < count; i++) {
    const bright = rand() > 0.8;
    stars.push({
      left: Math.round(rand() * 1000) / 10,
      top: Math.round(rand() * 900) / 10,
      size: bright ? 2 + rand() * 1.5 : 1 + rand() * 1.2,
      minOpacity: 0.12 + rand() * 0.2,
      maxOpacity: bright ? 0.7 + rand() * 0.3 : 0.4 + rand() * 0.3,
      twinkleDuration: 3.5 + rand() * 5,
      twinkleDelay: rand() * 6,
      driftDuration: 26 + rand() * 22,
    });
  }
  return stars;
}

/** Desktop gets a fuller field; mobile a sparse one (CSS hides the extra). */
export const desktopStars: Star[] = buildStars(26, 0x51ed);
export const mobileStars: Star[] = buildStars(10, 0x51ed);

export type Ship = {
  top: number; // % of hero height (upper/right sky)
  scale: number;
  duration: number; // s
  delay: number; // s
  opacity: number;
  tint: string;
};

export const ships: Ship[] = [
  { top: 14, scale: 1, duration: 26, delay: 2, opacity: 0.5, tint: "var(--color-cyan)" },
  { top: 24, scale: 0.7, duration: 34, delay: 14, opacity: 0.38, tint: "var(--color-blue)" },
  { top: 8, scale: 0.85, duration: 30, delay: 22, opacity: 0.32, tint: "var(--color-cyan-strong)" },
];

/**
 * Colony light sources, positioned over the right-hand colony motif of the
 * hero art. Percentages are tuned to the artwork; only shown on md+ where the
 * image anchors right.
 */
export type ColonyLight = {
  left: number;
  top: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
};

export const colonyLights: ColonyLight[] = [
  { left: 71.5, top: 20, size: 130, color: "rgba(90, 200, 255, 0.5)", duration: 9, delay: 0 },
  { left: 62, top: 40, size: 80, color: "rgba(80, 170, 255, 0.4)", duration: 7, delay: 1.5 },
  { left: 80, top: 34, size: 70, color: "rgba(120, 220, 255, 0.35)", duration: 8, delay: 3 },
  { left: 88, top: 26, size: 60, color: "rgba(90, 190, 255, 0.32)", duration: 10, delay: 4.5 },
  { left: 68, top: 52, size: 60, color: "rgba(70, 160, 255, 0.3)", duration: 6.5, delay: 2.2 },
];
