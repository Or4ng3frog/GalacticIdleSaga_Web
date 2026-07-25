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
  const acceptRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Move focus into the banner for keyboard users when it appears.
    acceptRef.current?.focus();
    if (!dismissible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dismissible, onDismiss]);

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      aria-describedby="consent-desc"
      className="fixed inset-x-3 bottom-3 z-[80] mx-auto max-w-2xl rounded-xl border border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)]/95 p-5 shadow-[0_0_50px_-16px_var(--color-cyan)] backdrop-blur-md sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2"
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
        We&rsquo;d like to use Google Analytics to understand how this page is
        used and improve it. Analytics only load if you accept — your choice is
        stored on this device and you can change it any time via{" "}
        <span className="text-ink-soft">Cookie Settings</span> in the footer. See
        our{" "}
        <Link
          href="/privacy"
          className="text-cyan underline-offset-2 hover:underline"
        >
          Privacy page
        </Link>
        .
      </p>

      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row-reverse sm:justify-start">
        <button
          ref={acceptRef}
          type="button"
          onClick={onAccept}
          className="rounded-md border border-[color:var(--border-cyan-strong)] bg-gradient-to-b from-[color:var(--color-blue)] to-[#2c5fe0] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_-10px_var(--color-cyan)] transition-transform hover:-translate-y-0.5"
        >
          Accept Analytics
        </button>
        <button
          type="button"
          onClick={onDecline}
          className="rounded-md border border-[color:var(--border-cyan)] bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:border-[color:var(--color-cyan)] hover:text-cyan"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
