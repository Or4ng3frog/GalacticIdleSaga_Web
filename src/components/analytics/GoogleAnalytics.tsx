"use client";

import Script from "next/script";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";

type GoogleAnalyticsProps = {
  /** Fire `cookie_accept` right after config — only on a fresh, in-session accept. */
  fireAcceptEvent?: boolean;
};

/**
 * Loads Google Analytics 4. This component is ONLY rendered once the visitor
 * has granted consent, so GA never loads beforehand. The `cookie_accept` event
 * is emitted inside the init script (after `config`) to guarantee correct
 * ordering in the dataLayer.
 */
export function GoogleAnalytics({ fireAcceptEvent }: GoogleAnalyticsProps) {
  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
          ${fireAcceptEvent ? `gtag('event', 'cookie_accept', { method: 'consent_banner' });` : ""}
        `}
      </Script>
    </>
  );
}
