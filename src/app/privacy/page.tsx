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
        lightweight and does not currently transmit personal data to any
        external service.
      </p>
      <h2 className="font-display text-lg font-semibold text-ink">
        Newsletter sign-up
      </h2>
      <p>
        The &ldquo;Get Early Updates&rdquo; form is currently a local demo. No
        email address you enter is sent or stored anywhere. Once a real mailing
        provider is connected, this page will describe exactly what is collected,
        why, and how to opt out.
      </p>
      <h2 className="font-display text-lg font-semibold text-ink">
        Cookies &amp; analytics
      </h2>
      <p>
        This page does not set tracking cookies or run third-party analytics. Any
        future changes will be documented here.
      </p>
    </LegalPage>
  );
}
