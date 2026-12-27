"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

type ConsentBannerProps = {
  onAccept: () => void;
  onDecline: () => void;
  onDismiss: () => void;
  /** When the visitor already made a choice (reopened via Cookie Settings). */
  dismissible: boolean;
};

/**
 * Compact, privacy-first analytics consent banner. Only handles analytics
 * consent — deliberately not a full CMP. Styled to match the sci-fi site.
 */
export function ConsentBanner({
  onAccept,
  onDecline,
  onDismiss,
  dismissible,
}: ConsentBannerProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Move focus into the banner for keyboard users when it appears.
    dialogRef.current?.focus({ preventScroll: true });
    if (!dismissible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dismissible, onDismiss]);

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      style={{ outline: "none" }}
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      aria-describedby="consent-desc"
      className="fixed inset-x-3 bottom-3 z-[80] mx-auto max-w-2xl rounded-xl border border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)]/95 p-4 shadow-[0_0_50px_-16px_var(--color-cyan)] outline-none backdrop-blur-md sm:inset-x-auto sm:p-5 sm:left-1/2 sm:-translate-x-1/2"
    >
      <div className="flex items-start justify-between gap-4">
        <h2
          id="consent-title"
          className="font-display text-sm font-semibold tracking-wide text-ink"
        >
          Analytics &amp; Cookies
        </h2>
        {dismissible ? (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Close cookie settings"
            className="-mr-1 -mt-1 rounded-md p-1 text-muted transition-colors hover:text-cyan"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        ) : null}
      </div>

      <p id="consent-desc" className="mt-2 text-sm leading-relaxed text-muted">
        May we use Google Analytics to improve this site and measure our
        advertising? It only loads if you accept. Change your choice any time
        under Cookie Settings in the footer.{" "}
        <Link
          href="/privacy"
          className="text-cyan underline-offset-2 hover:underline"
        >
          Privacy policy
        </Link>
      </p>

      <div className="mt-4 flex flex-row-reverse gap-2.5">
        <button
          type="button"
          onClick={onAccept}
          className="flex-1 rounded-md border border-[color:var(--border-cyan-strong)] bg-cyan/10 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-cyan/20"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={onDecline}
          className="flex-1 rounded-md border border-[color:var(--border-cyan-strong)] bg-cyan/10 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-cyan/20"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
