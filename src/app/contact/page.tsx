import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Contact — Galactic Idle Saga",
  description: "Get in touch with the Galactic Idle Saga team.",
};

export default function ContactPage() {
  return (
    <LegalPage title="Contact">
      <p>
        Have a question about Galactic Idle Saga, or want to follow the
        development more closely? We&rsquo;d love to hear from you.
      </p>
      <h2 className="font-display text-lg font-semibold text-ink">Email</h2>
      <p>
        A dedicated contact address will be published here. In the meantime, you
        can register your interest via the{" "}
        <Link href="/#updates" className="text-cyan hover:text-cyan-strong">
          early-updates form
        </Link>{" "}
        on the home page.
      </p>
      <h2 className="font-display text-lg font-semibold text-ink">Community</h2>
      <p>
        Links to the community channels and social accounts will be added as the
        project grows toward its first playable milestone.
      </p>
    </LegalPage>
  );
}
