"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { navLinks, hero } from "@/data/siteContent";
import { AnalyticsEvent, trackEvent } from "@/lib/analytics";
import { Wordmark } from "./Wordmark";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open; close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-b border-[color:var(--border-cyan)] bg-[color:var(--color-abyss)]/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          href="#main"
          className="rounded-md py-1 transition-opacity hover:opacity-80"
          aria-label="Galactic Idle Saga — home"
        >
          <Wordmark />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() =>
                    trackEvent(AnalyticsEvent.navigationClick, {
                      section: link.label,
                      location: "header",
                    })
                  }
                  className="text-sm font-medium tracking-wide text-ink-soft transition-colors hover:text-cyan"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={hero.primaryCta.href}
            onClick={() =>
              trackEvent(AnalyticsEvent.earlyUpdatesClick, { location: "header" })
            }
            className="rounded-md border border-[color:var(--border-cyan-strong)] bg-cyan/10 px-4 py-2 text-sm font-semibold text-cyan-strong transition-all hover:bg-cyan/20 hover:shadow-[0_0_24px_-8px_var(--color-cyan)]"
          >
            {hero.primaryCta.label}
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="relative block h-4 w-6" aria-hidden="true">
            <span
              className={`absolute left-0 h-0.5 w-6 bg-current transition-all duration-300 ${
                menuOpen ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-0.5 w-6 bg-current transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-6 bg-current transition-all duration-300 ${
                menuOpen ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="border-t border-[color:var(--border-cyan)] bg-[color:var(--color-abyss)]/95 backdrop-blur-md lg:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => {
                  trackEvent(AnalyticsEvent.navigationClick, {
                    section: link.label,
                    location: "mobile_menu",
                  });
                  setMenuOpen(false);
                }}
                className="block rounded-md px-3 py-3 text-base font-medium text-ink-soft transition-colors hover:bg-cyan/10 hover:text-cyan"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={hero.primaryCta.href}
              onClick={() => {
                trackEvent(AnalyticsEvent.earlyUpdatesClick, {
                  location: "mobile_menu",
                });
                setMenuOpen(false);
              }}
              className="block rounded-md border border-[color:var(--border-cyan-strong)] bg-cyan/10 px-3 py-3 text-center text-base font-semibold text-cyan-strong"
            >
              {hero.primaryCta.label}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
