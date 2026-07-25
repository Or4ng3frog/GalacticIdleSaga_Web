"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  colonyLights,
  desktopStars,
  mobileStars,
  ships,
  type Star,
} from "./heroFxData";

/**
 * The "Living Galaxy" hero visual: the real artwork plus decorative depth
 * layers (stars, nebula, ships, colony lights). Movement is CSS-driven;
 * only the mouse-parallax uses a rAF loop, which is disabled on touch devices
 * and when the user prefers reduced motion.
 *
 * The whole component is decorative — it sits behind the hero text and is
 * hidden from assistive tech via aria-hidden on the root.
 */
export function HeroVisual() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (reduceMotion || isTouch) return;

    let target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let raf = 0;
    let active = false;

    const onMove = (e: MouseEvent) => {
      const r = root.getBoundingClientRect();
      // Normalised -1..1 offset from the hero centre.
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!active) {
        active = true;
        loop();
      }
    };

    const onLeave = () => {
      // Ease layers back to their resting position.
      target = { x: 0, y: 0 };
      if (!active) {
        active = true;
        loop();
      }
    };

    const loop = () => {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;
      root.style.setProperty("--mx", current.x.toFixed(4));
      root.style.setProperty("--my", current.y.toFixed(4));

      const settled =
        Math.abs(target.x - current.x) < 0.001 &&
        Math.abs(target.y - current.y) < 0.001;
      if (settled) {
        active = false;
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    const parent = root.parentElement ?? root;
    parent.addEventListener("mousemove", onMove);
    parent.addEventListener("mouseleave", onLeave);
    return () => {
      parent.removeEventListener("mousemove", onMove);
      parent.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden [--mx:0] [--my:0]"
    >
      {/* Layer: hero artwork (slow zoom + subtle parallax) */}
      <div
        className="absolute inset-0"
        style={{ transform: "translate3d(calc(var(--mx) * 3px), calc(var(--my) * 3px), 0)" }}
      >
        <div className="fx-animated absolute inset-0 origin-center motion-safe:animate-[hero-zoom_28s_ease-in-out_infinite_alternate]">
          <Image
            src="/images/hero-galactic-idle-saga.png"
            alt="A luminous space colony crowned by a glowing tower, with a squad of heroes gazing toward a nearby planet."
            fill
            priority
            sizes="100vw"
            className="object-cover object-[68%_center] md:object-[75%_center]"
          />
        </div>
      </div>

      {/* Layer: readability overlays — dark on the left for the text column */}
      <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--color-space)] via-[color:var(--color-space)]/70 to-transparent md:via-[color:var(--color-space)]/35" />
      <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--color-space)]/60 via-transparent to-[color:var(--color-space)]" />

      {/* Layer: colony lights (md+, over the artwork's colony) */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{ transform: "translate3d(calc(var(--mx) * 5px), calc(var(--my) * 5px), 0)" }}
      >
        {colonyLights.map((light, i) => (
          <span
            key={i}
            className="fx-animated absolute rounded-full blur-xl motion-safe:animate-[light-pulse_var(--dur)_ease-in-out_infinite]"
            style={{
              left: `${light.left}%`,
              top: `${light.top}%`,
              width: `${light.size}px`,
              height: `${light.size}px`,
              marginLeft: `-${light.size / 2}px`,
              marginTop: `-${light.size / 2}px`,
              background: `radial-gradient(circle, ${light.color}, transparent 70%)`,
              // custom props for keyframe timing
              ["--dur" as string]: `${light.duration}s`,
              animationDelay: `${light.delay}s`,
            }}
          />
        ))}
        {/* Central tower energy surge */}
        <span
          className="fx-animated absolute origin-bottom motion-safe:animate-[tower-surge_10s_ease-in-out_infinite]"
          style={{
            left: "71.3%",
            top: "6%",
            width: "6px",
            height: "22%",
            marginLeft: "-3px",
            background:
              "linear-gradient(to top, rgba(120,220,255,0.7), rgba(120,220,255,0) 90%)",
            filter: "blur(2px)",
          }}
        />
      </div>

      {/* Layer: nebula glow (mid depth) */}
      <div
        className="absolute inset-0"
        style={{ transform: "translate3d(calc(var(--mx) * 5px), calc(var(--my) * 5px), 0)" }}
      >
        <div className="absolute right-[-10%] top-[-10%] h-[60vh] w-[60vh] rounded-full bg-[radial-gradient(circle,rgba(63,125,255,0.16),transparent_65%)] blur-2xl" />
        <div className="absolute bottom-[-20%] left-[10%] h-[40vh] w-[40vh] rounded-full bg-[radial-gradient(circle,rgba(67,212,255,0.1),transparent_65%)] blur-2xl" />
      </div>

      {/* Layer: stars (far depth) */}
      <StarField stars={desktopStars} className="hidden sm:block" />
      <StarField stars={mobileStars} className="sm:hidden" />

      {/* Layer: passing ships (near depth) */}
      <div
        className="absolute inset-0"
        style={{ transform: "translate3d(calc(var(--mx) * 8px), calc(var(--my) * 8px), 0)" }}
      >
        {ships.map((ship, i) => (
          <span
            key={i}
            className={`fx-animated absolute right-0 motion-safe:animate-[ship-cross_var(--dur)_linear_infinite] ${
              i > 0 ? "hidden md:block" : ""
            }`}
            style={{
              top: `${ship.top}%`,
              opacity: 0,
              ["--dur" as string]: `${ship.duration}s`,
              ["--ship-opacity" as string]: ship.opacity,
              animationDelay: `${ship.delay}s`,
              transform: `scale(${ship.scale})`,
            }}
          >
            <ShipGlyph tint={ship.tint} />
          </span>
        ))}
      </div>
    </div>
  );
}

function StarField({ stars, className }: { stars: Star[]; className?: string }) {
  return (
    <div
      className={`absolute inset-0 ${className ?? ""}`}
      style={{ transform: "translate3d(calc(var(--mx) * 2px), calc(var(--my) * 2px), 0)" }}
    >
      {stars.map((star, i) => (
        <span
          key={i}
          className="fx-animated absolute rounded-full bg-white motion-safe:animate-[star-drift_var(--drift)_ease-in-out_infinite_alternate]"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.maxOpacity,
            boxShadow: "0 0 4px rgba(180,220,255,0.8)",
            ["--drift" as string]: `${star.driftDuration}s`,
          }}
        >
          <span
            className="fx-animated absolute inset-0 rounded-full bg-white motion-safe:animate-[star-twinkle_var(--tw)_ease-in-out_infinite]"
            style={{
              ["--star-min" as string]: star.minOpacity,
              ["--star-max" as string]: star.maxOpacity,
              ["--tw" as string]: `${star.twinkleDuration}s`,
              animationDelay: `${star.twinkleDelay}s`,
            }}
          />
        </span>
      ))}
    </div>
  );
}

function ShipGlyph({ tint }: { tint: string }) {
  return (
    <svg
      width="46"
      height="12"
      viewBox="0 0 46 12"
      fill="none"
      aria-hidden="true"
      style={{ color: tint }}
    >
      {/* faint light trail */}
      <rect x="10" y="5" width="34" height="1.4" rx="0.7" fill="url(#trail)" />
      {/* hull */}
      <path
        d="M0 6c3-1.4 6-2 10-2 2 0 3 .6 4 2-1 1.4-2 2-4 2C6 8 3 7.4 0 6Z"
        fill="currentColor"
      />
      <circle cx="3" cy="6" r="1" fill="#fff" opacity="0.9" />
      <defs>
        <linearGradient id="trail" x1="10" y1="0" x2="44" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="currentColor" stopOpacity="0.6" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
