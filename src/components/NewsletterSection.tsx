"use client";

import { useId, useState } from "react";
import { newsletter } from "@/data/siteContent";
import { AnalyticsEvent, trackEvent } from "@/lib/analytics";

type Status = "idle" | "error" | "success";

// Pragmatic email check — good enough for a client-side demo gate.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterSection() {
  const inputId = useId();
  const messageId = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setStatus("error");
      return;
    }

    // TODO: connect to a real newsletter API / mailing provider.
    // For now we only confirm locally — no data leaves the browser.
    setStatus("success");
    setEmail("");
    trackEvent(AnalyticsEvent.newsletterSubmit, { location: "newsletter_section" });
  }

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
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              aria-invalid={status === "error"}
              aria-describedby={status !== "idle" ? messageId : undefined}
              className="w-full rounded-md border border-[color:var(--border-cyan-strong)] bg-[color:var(--color-abyss)]/80 px-4 py-3 text-base text-ink placeholder:text-muted focus:border-[color:var(--color-cyan)] focus:outline-none focus-visible:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-md border border-[color:var(--border-cyan-strong)] bg-gradient-to-b from-[color:var(--color-blue)] to-[#2c5fe0] px-7 py-3 text-base font-semibold text-white shadow-[0_0_26px_-8px_var(--color-cyan)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_0_34px_-6px_var(--color-cyan)]"
          >
            {newsletter.cta}
          </button>
        </form>

        {/* Accessible live status message */}
        <p
          id={messageId}
          role="status"
          aria-live="polite"
          className={`mt-4 min-h-[1.25rem] text-sm ${
            status === "error"
              ? "text-[#ff9b9b]"
              : status === "success"
                ? "text-[color:var(--color-cyan-strong)]"
                : "text-transparent"
          }`}
        >
          {status === "error" &&
            "Please enter a valid email address (e.g. name@galaxy.com)."}
          {status === "success" &&
            "Thanks — you're on the list. We'll be in touch as the galaxy takes shape."}
          {status === "idle" && " "}
        </p>
      </div>
    </section>
  );
}
