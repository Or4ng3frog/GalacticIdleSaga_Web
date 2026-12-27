import type { Metadata } from "next";
import { AlphaGuide, DE } from "@/components/AlphaGuide";

/** Unlisted page for invited testers. Not linked anywhere, not indexed. */
export const metadata: Metadata = {
  title: "Geschlossene Alpha — Galactic Idle Saga",
  description: "Alles, was eingeladene Tester zum Start brauchen.",
  alternates: { canonical: "/alpha/de", languages: { en: "/alpha", de: "/alpha/de" } },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    url: "/alpha/de",
    siteName: "Galactic Idle Saga",
    title: "Galactic Idle Saga: geschlossene Alpha",
    description: "Spiel die frühe Version direkt im Browser und sag uns, was du denkst. Ohne Konto, ohne Download.",
    locale: "de_DE",
    images: [{ url: "/images/share-alpha.jpg", width: 1200, height: 630, alt: "Galactic Idle Saga: geschlossene Alpha" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galactic Idle Saga: geschlossene Alpha",
    description: "Spiel die frühe Version direkt im Browser und sag uns, was du denkst. Ohne Konto, ohne Download.",
    images: ["/images/share-alpha.jpg"],
  },
};

export default function Page() {
  return <AlphaGuide t={DE} lang="de" />;
}
