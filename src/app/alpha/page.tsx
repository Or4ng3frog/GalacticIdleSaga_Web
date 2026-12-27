import type { Metadata } from "next";
import { AlphaGuide, EN } from "@/components/AlphaGuide";

/** Unlisted page for invited testers. Not linked anywhere, not indexed. */
export const metadata: Metadata = {
  title: "Closed alpha — Galactic Idle Saga",
  description: "Everything invited testers need to start playing.",
  alternates: { canonical: "/alpha", languages: { en: "/alpha", de: "/alpha/de" } },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    url: "/alpha",
    siteName: "Galactic Idle Saga",
    title: "Galactic Idle Saga: closed alpha",
    description: "Play the early version in your browser and tell us what you think. No account, no download.",
    locale: "en_US",
    images: [{ url: "/images/share-alpha.jpg", width: 1200, height: 630, alt: "Galactic Idle Saga: closed alpha" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galactic Idle Saga: closed alpha",
    description: "Play the early version in your browser and tell us what you think. No account, no download.",
    images: ["/images/share-alpha.jpg"],
  },
};

export default function Page() {
  return <AlphaGuide t={EN} lang="en" />;
}
