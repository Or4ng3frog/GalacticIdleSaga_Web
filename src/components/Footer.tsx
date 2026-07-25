import Link from "next/link";
import { footerLinks } from "@/data/siteContent";
import { Wordmark } from "./Wordmark";
import { CookieSettingsButton } from "./analytics/CookieSettingsButton";

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--border-cyan)] bg-[color:var(--color-abyss)]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-8 sm:px-8 md:flex-row">
        <Link
          href="#top"
          className="rounded-md transition-opacity hover:opacity-80"
          aria-label="Galactic Idle Saga — back to top"
        >
          <Wordmark />
        </Link>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-cyan"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className="text-sm text-muted transition-colors hover:text-cyan" />
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-[color:var(--border-cyan)]/40">
        <p className="mx-auto max-w-7xl px-5 py-4 text-center text-xs text-muted sm:px-8">
          © {new Date().getFullYear()} Galactic Idle Saga. All rights reserved. ·
          Concept &amp; coming-soon page.
        </p>
      </div>
    </footer>
  );
}
