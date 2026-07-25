import type { Metadata, Viewport } from "next";
import { Orbitron, Inter } from "next/font/google";
import "./globals.css";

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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Galactic Idle Saga — Build your colony. Forge your heroes.",
  description:
    "A sci-fi idle RPG where you freely build your own space colony, develop extraordinary heroes, and lead powerful teams into strategic battles across the galaxy. Coming soon.",
  keywords: [
    "Galactic Idle Saga",
    "sci-fi idle RPG",
    "space colony game",
    "hero progression",
    "strategy game",
  ],
  openGraph: {
    title: "Galactic Idle Saga",
    description:
      "Build your colony. Forge your heroes. Conquer the galaxy. A sci-fi idle RPG — coming soon.",
    type: "website",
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
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
