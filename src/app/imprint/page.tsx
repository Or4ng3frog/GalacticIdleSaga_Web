import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Imprint — Galactic Idle Saga",
  description: "Imprint / legal notice for the Galactic Idle Saga concept site.",
};

export default function ImprintPage() {
  return (
    <LegalPage title="Imprint">
      <p>
        Galactic Idle Saga is an in-development sci-fi idle RPG. This concept
        site presents the vision for the game ahead of launch.
      </p>
      <h2 className="font-display text-lg font-semibold text-ink">
        Responsible for content
      </h2>
      <p>
        Studio / publisher details will be listed here, including the legal
        entity, registered address, and contact information required by
        applicable law.
      </p>
      <h2 className="font-display text-lg font-semibold text-ink">Contact</h2>
      <p>
        For enquiries, please use the details on the{" "}
        <Link href="/contact" className="text-cyan hover:text-cyan-strong">
          contact page
        </Link>
        .
      </p>
    </LegalPage>
  );
}
