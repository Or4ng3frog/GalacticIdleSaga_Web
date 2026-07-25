/**
 * Central content source for the Galactic Idle Saga landing page.
 * Keeping copy and structured data here keeps the components presentational
 * and makes future content edits a single-file change.
 */

export type IconName =
  | "colony"
  | "hero"
  | "team"
  | "arena"
  | "resource"
  | "building"
  | "battle";

export const site = {
  name: "Galactic Idle Saga",
  eyebrow: "Coming Soon · Sci-Fi Idle RPG",
  tagline: "A sci-fi idle RPG of colonies, heroes and tactical galactic warfare.",
} as const;

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Vision", href: "#vision" },
  { label: "Features", href: "#features" },
  { label: "Progression", href: "#progression" },
  { label: "Roadmap", href: "#roadmap" },
];

export const hero = {
  eyebrow: "Coming Soon · Sci-Fi Idle RPG",
  headlineLines: ["Build your colony.", "Forge your heroes.", "Conquer the galaxy."],
  subheadline:
    "A sci-fi idle RPG where you freely build your own space colony, develop extraordinary heroes, and lead powerful teams into strategic battles across the galaxy.",
  primaryCta: { label: "Get Early Updates", href: "#updates" },
  secondaryCta: { label: "Explore the Vision", href: "#vision" },
  chips: [
    { label: "Free Colony Building", icon: "colony" as IconName },
    { label: "Hero Progression", icon: "hero" as IconName },
    { label: "10-Hero Teams", icon: "team" as IconName },
    { label: "Strategic Arena", icon: "arena" as IconName },
  ],
} as const;

export type Feature = {
  icon: IconName;
  title: string;
  description: string;
};

export const featuresHeading = "What Makes Galactic Idle Saga Different";

export const features: Feature[] = [
  {
    icon: "colony",
    title: "Freely Build Your Colony",
    description:
      "Design your safe space colony exactly the way you want, with meaningful buildings and visible progression.",
  },
  {
    icon: "hero",
    title: "Develop Extraordinary Heroes",
    description:
      "Train, upgrade, and evolve unique heroes through time, strategy, and personal progression paths.",
  },
  {
    icon: "team",
    title: "Lead Powerful 10-Hero Teams",
    description:
      "Assemble large squads with real synergy, roles, formations, and tactical depth.",
  },
  {
    icon: "arena",
    title: "Expand the Arena",
    description:
      "Upgrade your arena, unlock larger battle formats, and strengthen your strategic options over time.",
  },
];

export const vision = {
  heading: "A Living Colony at the Center of Your Progress",
  title: "Build. Train. Battle. Evolve.",
  body: "Your colony is a safe and freely designed headquarters — the place where heroes grow, new systems unlock, and every step of progress becomes visible.",
  points: [
    "Safe colony",
    "Free placement",
    "Hero development",
    "Visible progression",
  ],
} as const;

export type ProgressStep = {
  index: string;
  icon: IconName;
  title: string;
};

export const progressionHeading = "How Progress Feels";
export const progressionCaption =
  "Meaningful growth without excessive waiting times or forced paywalls.";

export const progressionSteps: ProgressStep[] = [
  { index: "01", icon: "resource", title: "Collect Resources" },
  { index: "02", icon: "building", title: "Upgrade Buildings" },
  { index: "03", icon: "hero", title: "Train Heroes" },
  { index: "04", icon: "battle", title: "Win Tactical Battles" },
];

export type RoadmapPhase = {
  phase: string;
  title: string;
  image: string;
};

export const roadmapHeading = "The Journey Ahead";

export const roadmap: RoadmapPhase[] = [
  {
    phase: "Phase 1",
    title: "Playable Colony Prototype",
    image: "/images/roadmap-phase-1-colony-prototype.png",
  },
  {
    phase: "Phase 2",
    title: "Hero Progression & Combat",
    image: "/images/roadmap-phase-2-hero-progression-combat.png",
  },
  {
    phase: "Phase 3",
    title: "Arena, Expeditions & Expanded Systems",
    image: "/images/roadmap-phase-3-arena-expeditions-expanded-systems.png",
  },
];

export const newsletter = {
  heading: "Be there from the beginning.",
  body: "Follow the development of Galactic Idle Saga and get early updates as the galaxy takes shape.",
  placeholder: "Enter your email",
  cta: "Notify Me",
} as const;

export type FooterLink = { label: string; href: string };

export const footerLinks: FooterLink[] = [
  { label: "Imprint", href: "/imprint" },
  { label: "Privacy", href: "/privacy" },
  { label: "Contact", href: "/contact" },
];
