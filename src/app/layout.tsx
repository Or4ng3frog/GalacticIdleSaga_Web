import type { Metadata, Viewport } from "next";
import { Orbitron, Inter } from "next/font/google";
import "./globals.css";
import { ConsentProvider } from "@/components/analytics/ConsentProvider";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-orbitron",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Canonical production domain. Override with NEXT_PUBLIC_SITE_URL if needed.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://galacticidlesaga.com";

const description =
  "A sci-fi idle RPG where you freely build your own space colony, develop extraordinary heroes, and lead powerful teams into strategic battles across the galaxy. Coming soon.";

const shareDescription =
  "Build your colony. Forge your heroes. Conquer the galaxy. A sci-fi idle RPG — coming soon.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Galactic Idle Saga",
  title: "Galactic Idle Saga — Build your colony. Forge your heroes.",
  description,
  keywords: [
    "Galactic Idle Saga",
    "sci-fi idle RPG",
    "space colony game",
    "hero progression",
    "strategy game",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Galactic Idle Saga",
    title: "Galactic Idle Saga",
    description: shareDescription,
    locale: "en_US",
    images: [
      {
        url: "/images/hero-galactic-idle-saga.png",
        width: 1672,
        height: 941,
        alt: "Galactic Idle Saga — a luminous space colony and a squad of heroes.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galactic Idle Saga",
    description: shareDescription,
    images: ["/images/hero-galactic-idle-saga.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#05070f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${inter.variable}`}>
      <body>
        <ConsentProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-ink"
          >
            Skip to content
          </a>
          {children}
        </ConsentProvider>
      </body>
    </html>
  );
}
