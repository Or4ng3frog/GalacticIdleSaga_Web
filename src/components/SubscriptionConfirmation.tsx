"use client";

import { useEffect, useState } from "react";

/**
 * Lightweight confirmation notice shown after the Brevo Double-Opt-In redirect
 * (`?subscription=confirmed`). It reads the flag on mount (client-only, so no
 * hydration mismatch), then strips the query param via history.replaceState so a
 * refresh won't re-trigger it. Fixed-positioned — it never shifts page layout.
 */
export function SubscriptionConfirmation() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    // Only claim confirmation for the exact expected value.
    if (params.get("subscription") !== "confirmed") return;

    setVisible(true);
    params.delete("subscription");
    const query = params.toString();
    const nextUrl =
      window.location.pathname +
      (query ? `?${query}` : "") +
      window.location.hash;
    window.history.replaceState(null, "", nextUrl);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-3 top-20 z-[70] mx-auto flex max-w-md items-start gap-3 rounded-xl border border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)]/95 p-4 shadow-[0_0_50px_-16px_var(--color-cyan)] backdrop-blur-md sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2"
    >
      <span
        aria-hidden="true"
        className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)] text-cyan shadow-[0_0_16px_-4px_var(--color-cyan)]"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 12.5l4 4 10-10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <div className="flex-1">
        <p className="font-display text-sm font-semibold tracking-wide text-ink">
          You are on the waitlist
        </p>
        <p className="mt-1 text-sm text-muted">
          Thank you. We will write to you as soon as you can play.
        </p>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss confirmation"
        className="-mr-1 -mt-1 rounded-md p-1 text-muted transition-colors hover:text-cyan"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 6l12 12M18 6L6 18"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}
