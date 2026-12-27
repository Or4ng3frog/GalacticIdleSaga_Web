"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { newsletter } from "@/data/siteContent";
import { AnalyticsEvent, trackEvent } from "@/lib/analytics";

type Status = "idle" | "loading" | "success" | "invalid" | "ratelimited" | "error";

// Light client-side check for instant feedback — the server re-validates.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MESSAGES: Record<Exclude<Status, "idle">, string> = {
  loading: "Sending…",
  success:
    "Almost there — please check your inbox and confirm your email address.",
  invalid: "Please enter a valid email address.",
  ratelimited: "Too many requests. Please try again in a moment.",
  error: "Something went wrong. Please try again in a moment.",
};

type NewsletterResponse = {
  success?: boolean;
  code?: string;
  message?: string;
  debugMode?: boolean;
  debug?: string;
};

export function NewsletterSection() {
  const inputId = useId();
  const messageId = useId();
  const honeypotId = useId();
  const debugId = useId();
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot — must stay empty
  const [status, setStatus] = useState<Status>("idle");
  // Sanitized server diagnostics — only ever populated when the API runs with
  // NEWSLETTER_DEBUG=1. Kept across edits of the input so the text stays
  // readable while the user reacts to the error; cleared on the next submit.
  const [debugMode, setDebugMode] = useState(false);
  const [debug, setDebug] = useState("");
  // Synchronous guard: state updates are async, so a ref reliably blocks
  // rapid duplicate submissions that fire before the re-render disables the UI.
  const pendingRef = useRef(false);

  const isLoading = status === "loading";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pendingRef.current) return; // prevent duplicate submissions while pending

    const trimmed = email.trim();
    if (!EMAIL_RE.test(trimmed)) {
      setStatus("invalid");
      return;
    }

    pendingRef.current = true;
    setStatus("loading");
    // A fresh attempt starts from a clean diagnostic slate.
    setDebugMode(false);
    setDebug("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: trimmed, company }),
      });

      let data: NewsletterResponse = {};
      try {
        data = (await res.json()) as NewsletterResponse;
      } catch {
        /* ignore non-JSON body */
      }

      if (data.debugMode === true) {
        setDebugMode(true);
        setDebug(typeof data.debug === "string" ? data.debug : "");
      }

      if (res.ok && data.success) {
        setStatus("success");
        setEmail("");
        // Fire only after the address was accepted onto the Brevo pending
        // list. No email address or PII is ever sent to analytics.
        trackEvent(AnalyticsEvent.newsletterSubmit, {
          source: "landing_page",
          method: "brevo_automation_double_opt_in",
        });
        return;
      }

      if (res.status === 400 && data.code === "INVALID_EMAIL") {
        setStatus("invalid");
      } else if (res.status === 429) {
        setStatus("ratelimited");
      } else {
        setStatus("error");
      }
      trackEvent(AnalyticsEvent.newsletterSubmitError, {
        reason: data.code ?? `http_${res.status}`,
      });
    } catch {
      setStatus("error");
      trackEvent(AnalyticsEvent.newsletterSubmitError, {
        reason: "network_error",
      });
    } finally {
      pendingRef.current = false;
    }
  }

  // `debugMode` is only ever set from a *failed* response, and it survives the
  // status reset that editing the input triggers — the diagnostics stay on
  // screen until the next submit, instead of vanishing on the first keystroke.
  const showDebug = debugMode && !isLoading;

  const message = status === "idle" ? " " : MESSAGES[status];
  const tone =
    status === "success"
      ? "text-[color:var(--color-cyan-strong)]"
      : status === "loading"
        ? "text-muted"
        : status === "idle"
          ? "text-transparent"
          : "text-[#ff9b9b]";

  return (
    <section
      id="updates"
      aria-labelledby="updates-heading"
      className="relative overflow-hidden pb-24 pt-16 sm:pb-28 sm:pt-20"
    >
      {/* Planet-rim / space glow backdrop */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -bottom-40 left-1/2 h-[60vh] w-[120vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(circle_at_50%_0,rgba(63,125,255,0.25),transparent_55%)]" />
        <div className="absolute -bottom-[42vh] left-1/2 h-[60vh] w-[90vw] -translate-x-1/2 rounded-[50%] border-t border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)]" />
      </div>

      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <h2
          id="updates-heading"
          className="font-display text-3xl font-bold text-ink sm:text-4xl"
        >
          {newsletter.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-ink-soft sm:text-lg">
          {newsletter.body}
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto mt-9 flex max-w-lg flex-col gap-3 sm:flex-row"
        >
          {/* Honeypot — visually hidden, off the tab order. Bots fill it. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden"
          >
            <label htmlFor={honeypotId}>Company (leave this field empty)</label>
            <input
              id={honeypotId}
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>

          <div className="flex-1 text-left">
            <label htmlFor={inputId} className="sr-only">
              Email address
            </label>
            <input
              id={inputId}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={newsletter.placeholder}
              value={email}
              disabled={isLoading}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle" && status !== "loading") setStatus("idle");
              }}
              aria-invalid={status === "invalid"}
              aria-describedby={messageId}
              className="w-full rounded-md border border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)]/80 px-4 py-3 text-base text-ink placeholder:text-muted focus:border-[color:var(--color-cyan)] focus:outline-none focus-visible:outline-none disabled:opacity-60"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            aria-busy={isLoading}
            className="rounded-md border border-[color:var(--border-cyan-strong)] bg-gradient-to-b from-[color:var(--color-blue)] to-[#2c5fe0] px-7 py-3 text-base font-semibold text-white shadow-[0_0_26px_-8px_var(--color-cyan)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_0_34px_-6px_var(--color-cyan)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {isLoading ? "Sending…" : newsletter.cta}
          </button>
        </form>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted">
          By joining you agree to receive emails about the development and
          launch of Galactic Idle Saga. You can unsubscribe at any time. For
          ages 16 and over. Details in our{" "}
          <Link href="/privacy" className="text-cyan underline underline-offset-2 hover:text-cyan-strong">
            privacy policy
          </Link>
          .
        </p>

        {/* Accessible live status message */}
        <p
          id={messageId}
          role="status"
          aria-live="polite"
          className={`mt-4 min-h-[1.25rem] text-sm ${tone}`}
        >
          {message}
        </p>

        {/* Sanitized server diagnostics — only rendered when the API was
            deployed with NEWSLETTER_DEBUG=1 and the request failed. */}
        {showDebug && (
          <pre
            id={debugId}
            className="mx-auto mt-3 max-w-lg overflow-x-auto whitespace-pre-wrap break-words rounded-md border border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)]/80 p-3 text-left font-mono text-xs text-muted"
          >
            {`debug: ${debug || "(no details returned)"}`}
          </pre>
        )}
      </div>
    </section>
  );
}
