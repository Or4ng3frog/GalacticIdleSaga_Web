import type { Metadata } from "next";
import { AlphaGuide, DE } from "@/components/AlphaGuide";

/** Unlisted page for invited testers. Not linked anywhere, not indexed. */
export const metadata: Metadata = {
  title: "Geschlossene Alpha — Galactic Idle Saga",
  description: "Alles, was eingeladene Tester zum Start brauchen.",
  alternates: { canonical: "/alpha/de", languages: { en: "/alpha", de: "/alpha/de" } },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <AlphaGuide t={DE} lang="de" />;
}
