import type { Metadata, Viewport } from "next";
import { Orbitron, Inter } from "next/font/google";
import "./globals.css";
import { LAUNCH } from "@/data/siteContent";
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

const description = `Build your own space colony, collect 32 heroes and dial the gate to unknown worlds. A sci-fi idle RPG coming in ${LAUNCH}. Join the waitlist.`;

const shareDescription = `Build your colony. Forge your heroes. Conquer the galaxy. Coming ${LAUNCH}: join the waitlist.`;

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
        url: "/images/share.jpg",
        width: 1200,
        height: 630,
        alt: `Galactic Idle Saga, a sci-fi idle RPG. Coming ${LAUNCH}.`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galactic Idle Saga",
    description: shareDescription,
    images: ["/images/share.jpg"],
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
