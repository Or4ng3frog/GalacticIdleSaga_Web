import type { Metadata } from "next";
import { AlphaGuide, EN } from "@/components/AlphaGuide";

/** Unlisted page for invited testers. Not linked anywhere, not indexed. */
export const metadata: Metadata = {
  title: "Closed alpha — Galactic Idle Saga",
  description: "Everything invited testers need to start playing.",
  alternates: { canonical: "/alpha", languages: { en: "/alpha", de: "/alpha/de" } },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <AlphaGuide t={EN} lang="en" />;
}
