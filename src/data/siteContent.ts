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

/** Public launch wording. Change it here once and every section follows. */
export const LAUNCH = "2027";

export const site = {
  name: "Galactic Idle Saga",
  eyebrow: `Coming ${LAUNCH} · Sci-Fi Idle RPG`,
  tagline: "A sci-fi idle RPG of colonies, heroes and tactical galactic warfare.",
} as const;

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "Gameplay", href: "#gameplay" },
  { label: "Progression", href: "#progression" },
  { label: "Roadmap", href: "#roadmap" },
];

export const hero = {
  eyebrow: `Coming ${LAUNCH} · Sci-Fi Idle RPG`,
  headlineLines: ["Build your colony.", "Forge your heroes.", "Conquer the galaxy."],
  subheadline:
    "A sci-fi idle RPG where you build your own space colony, collect heroes from five factions and step through the gate to worlds nobody has seen. Your colony keeps growing while you are away.",
  primaryCta: { label: "Join the Waitlist", href: "#updates" },
  secondaryCta: { label: "See the Game", href: "#gameplay" },
  chips: [
    { label: "Free Colony Building", icon: "colony" as IconName },
    { label: "32 Heroes", icon: "hero" as IconName },
    { label: "10-Hero Teams", icon: "team" as IconName },
    { label: "Plays On While You Rest", icon: "resource" as IconName },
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
      "Choose where every building stands. Each upgrade opens something new and shows on the platform.",
  },
  {
    icon: "hero",
    title: "Develop Extraordinary Heroes",
    description:
      "Raise 32 heroes with levels, gear and up to seven stars. Some earned, some rescued, some hidden.",
  },
  {
    icon: "team",
    title: "Lead Powerful 10-Hero Teams",
    description:
      "Set your formation, combine factions and pick roles that work together when it counts.",
  },
  {
    icon: "battle",
    title: "Step Through the Gate",
    description:
      "Fight across ten planets and 100 campaign stages, then dial your own codes to unknown worlds.",
  },
];

export const showcase = {
  heading: "See It in Action",
  body: "Real screenshots from the current development version. Details may still change before launch.",
  shots: [
    {
      image: "/images/game/colony.webp",
      alt: "The colony: a glowing Nexus Core surrounded by labs, reactors and workshops on a floating platform.",
      title: "Your colony never sleeps",
      text: "Place every building yourself. Your colony keeps producing and your patrol keeps fighting while you are away.",
    },
    {
      image: "/images/game/boss-battle.webp",
      alt: "Ten heroes fight Azhar, the Sphinx, while the boss charges its Final Riddle attack.",
      title: "Bosses that fight back",
      text: "When a boss charges its big attack, time your ultimates to interrupt it. Fire them together for combos.",
    },
    {
      image: "/images/game/hero.webp",
      alt: "Hero page of Veyra Asch with her gear, skills, stars and stats.",
      title: "32 heroes, five factions",
      text: "Collect, level and equip them. Every hero has a class, an ultimate and a tactical role in your team.",
    },
    {
      image: "/images/game/gate-worlds.webp",
      alt: "Gate Worlds: three discovered worlds and the option to dial any code.",
      title: "95,040 worlds to dial",
      text: "Every gate code leads somewhere. Find rare worlds, fill your Star Atlas and share codes with friends.",
    },
  ],
} as const;

export type ProgressStep = {
  index: string;
  icon: IconName;
  title: string;
};

export const progressionHeading = "How Progress Feels";
export const progressionCaption =
  "Your heroes keep earning while you are offline. Come back, collect and take the next step.";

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
    phase: "Done",
    title: "Colony, 32 heroes and 100 campaign stages",
    image: "/images/roadmap-phase-1-colony-prototype.png",
  },
  {
    phase: "Now",
    title: "Playtests, balancing and polish",
    image: "/images/roadmap-phase-2-hero-progression-combat.png",
  },
  {
    phase: LAUNCH,
    title: "Launch in your browser, with a mobile app to follow",
    image: "/images/roadmap-phase-3-arena-expeditions-expanded-systems.png",
  },
];

export const newsletter = {
  heading: "Join the waitlist",
  body: `Galactic Idle Saga launches in ${LAUNCH}. Leave your email and you will be among the first to know when you can play.`,
  placeholder: "Enter your email",
  cta: "Join the Waitlist",
} as const;

export type FooterLink = { label: string; href: string };

export const footerLinks: FooterLink[] = [
  { label: "Imprint", href: "/imprint" },
  { label: "Privacy", href: "/privacy" },
  { label: "Contact", href: "/contact" },
];
