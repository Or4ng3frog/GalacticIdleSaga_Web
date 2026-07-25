import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy — Galactic Idle Saga",
  description: "Privacy information for the Galactic Idle Saga concept site.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy">
      <p>
        We take your privacy seriously. This concept site is intentionally
        lightweight. No analytics or third-party tracking runs unless you
        explicitly opt in.
      </p>
      <h2 className="font-display text-lg font-semibold text-ink">
        Newsletter sign-up
      </h2>
      <p>
        When you submit your email address through the &ldquo;Get Early
        Updates&rdquo; form, we use a{" "}
        <strong className="text-ink-soft">Double-Opt-In</strong> process to
        register you for our newsletter.
      </p>
      <ul className="list-disc space-y-2 pl-5 text-ink-soft">
        <li>
          Your email address is sent to{" "}
          <strong className="text-ink-soft">Brevo</strong>, our email/newsletter
          service provider, which handles delivery of newsletter emails.
        </li>
        <li>
          Your address is first stored only in a{" "}
          <strong className="text-ink-soft">
            temporary confirmation list
          </strong>{" "}
          at Brevo. It is not part of our newsletter list at this point.
        </li>
        <li>
          An automated workflow at Brevo then sends you a confirmation email.
        </li>
        <li>
          Only after you click the confirmation link is your address moved to
          the final newsletter list and removed from the temporary confirmation
          list — so no one can subscribe your address without access to your
          inbox.
        </li>
        <li>
          If you do not confirm, your address stays in the temporary list and{" "}
          <strong className="text-ink-soft">
            never receives newsletter campaigns
          </strong>
          .
        </li>
        <li>
          You can unsubscribe at any time using the unsubscribe link included in
          every newsletter email.
        </li>
      </ul>
      <p className="rounded-md border border-[color:var(--border-cyan)] bg-[color:var(--color-panel)]/50 px-4 py-3 text-sm text-muted">
        <strong className="text-ink-soft">TODO (legal):</strong> The controller
        identity, legal basis, Brevo data-processing agreement, and any
        international-transfer disclosures still require review and finalization
        with qualified legal advice before production launch. This also includes
        the <strong className="text-ink-soft">retention and deletion period
        for unconfirmed addresses</strong> held in the temporary confirmation
        list, which is not yet defined.
      </p>
      <h2 className="font-display text-lg font-semibold text-ink">
        Analytics &amp; cookies
      </h2>
      <p>
        This site may use <strong className="text-ink-soft">Google Analytics 4</strong>{" "}
        to understand how the page is used so we can improve it. Analytics are{" "}
        <strong className="text-ink-soft">off by default</strong> and only load
        after you actively choose &ldquo;Accept Analytics&rdquo; in the consent
        banner.
      </p>
      <ul className="list-disc space-y-2 pl-5 text-ink-soft">
        <li>
          If you decline, no Google Analytics scripts are loaded and no analytics
          cookies are set.
        </li>
        <li>
          When enabled, Google Analytics loads with IP anonymization and may set
          its own cookies to measure usage. Data is processed by Google.
        </li>
        <li>
          Your choice is stored locally on your device only (a{" "}
          <code className="text-cyan">localStorage</code> value named{" "}
          <code className="text-cyan">gis_analytics_consent</code>) — it is not a
          tracking cookie.
        </li>
        <li>
          You can change your decision at any time via the{" "}
          <strong className="text-ink-soft">Cookie Settings</strong> link in the
          footer.
        </li>
      </ul>
      <p className="rounded-md border border-[color:var(--border-cyan)] bg-[color:var(--color-panel)]/50 px-4 py-3 text-sm text-muted">
        <strong className="text-ink-soft">TODO (legal):</strong> This section
        describes the technical behavior accurately, but the full legal wording
        (controller details, legal basis, retention periods, Google data-processing
        and international-transfer disclosures) still needs to be finalized with
        qualified legal advice before production launch.
      </p>
    </LegalPage>
  );
}
