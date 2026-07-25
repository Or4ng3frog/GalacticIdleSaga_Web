/**
 * Lightweight analytics + consent helpers for Galactic Idle Saga.
 *
 * Google Analytics is only ever loaded after the visitor explicitly grants
 * consent (see ConsentProvider). These helpers are safe to call anywhere:
 * `trackEvent` is a no-op until GA has actually been loaded.
 */

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";

export const CONSENT_STORAGE_KEY = "gis_analytics_consent";

export type ConsentValue = "granted" | "denied";

/** Named events tracked across the site. */
export const AnalyticsEvent = {
  earlyUpdatesClick: "early_updates_click",
  exploreVisionClick: "explore_vision_click",
  newsletterSubmit: "newsletter_submit",
  newsletterSubmitError: "newsletter_submit_error",
  navigationClick: "navigation_click",
  cookieAccept: "cookie_accept",
  cookieDecline: "cookie_decline",
} as const;

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/** Read the stored consent choice, tolerating both the plain and JSON forms. */
export function readConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw === "granted" || raw === "denied") return raw;
    if (raw) {
      const parsed = JSON.parse(raw) as { analytics?: boolean };
      if (typeof parsed?.analytics === "boolean") {
        return parsed.analytics ? "granted" : "denied";
      }
    }
  } catch {
    /* ignore storage/parse errors */
  }
  return null;
}

export function writeConsent(value: ConsentValue): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    /* storage may be unavailable (private mode) — fail silently */
  }
}

/**
 * GA supports a global kill-switch of the form `window['ga-disable-<ID>']`.
 * We flip it so a later "Decline" stops tracking even if GA was already loaded.
 */
export function setGaDisabled(disabled: boolean): void {
  if (typeof window === "undefined" || !GA_MEASUREMENT_ID) return;
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_MEASUREMENT_ID}`] =
    disabled;
}

/** Send a GA event. No-op unless GA has been loaded (i.e. consent granted). */
export function trackEvent(
  name: string,
  params?: Record<string, unknown>,
): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params ?? {});
}
