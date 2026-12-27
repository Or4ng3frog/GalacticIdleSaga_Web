import type { Metadata } from "next";
import Image from "next/image";
import { H, LegalPage, Mail } from "@/components/LegalPage";

/** Unlisted page for invited testers. Not linked anywhere, not indexed. */
export const metadata: Metadata = {
  title: "Closed alpha — Galactic Idle Saga",
  description: "Everything invited testers need to start playing.",
  alternates: { canonical: "/alpha" },
  robots: { index: false, follow: false },
};

const PLAY = "https://play.galacticidlesaga.com/";
const SHOTS = [
  ["colony", "The colony around the Nexus Core"],
  ["boss-battle", "A battle against a planet boss"],
  ["gate-worlds", "Choosing a world at the Nexus Gate"],
];
const steps = "list-decimal space-y-2 pl-5 marker:text-gold";
const list = "list-disc space-y-2 pl-5";

export default function AlphaPage() {
  return (
    <LegalPage title="Welcome to the closed alpha">
      <p>
        Thank you for testing Galactic Idle Saga. You rebuild a lost colony,
        lead a team of heroes and open the Nexus Gate to new worlds. It runs in
        your browser, with no account and no download.
      </p>
      <div className="grid grid-cols-3 gap-2 sm:max-w-xl sm:gap-4">
        {SHOTS.map(([src, alt]) => (
          <Image
            key={src}
            src={`/images/game/${src}.webp`}
            alt={alt}
            width={402}
            height={804}
            sizes="(min-width: 640px) 190px, 33vw"
            className="rounded-lg border border-[color:var(--border-cyan)]"
          />
        ))}
      </div>

      <H>On iPhone and iPad</H>
      <ol className={steps}>
        <li>
          Open{" "}
          <a href={PLAY} className="text-cyan underline underline-offset-2 hover:text-cyan-strong">
            play.galacticidlesaga.com
          </a>{" "}
          in Safari. If this page opened inside another app, copy the address
          into Safari first.
        </li>
        <li>Tap Share, then Add to Home Screen.</li>
        <li>Start the game from its new icon and play only there.</li>
      </ol>
      <p>
        Please do this before you play. The icon has its own save, and Safari can
        delete saves of sites you have not opened for a while.
      </p>

      <H>On Android and computers</H>
      <p>
        Open the game in a current version of Chrome, Edge or Firefox and start
        playing. On a computer it looks best in a tall, narrow window.
      </p>
      <a
        href={PLAY}
        className="inline-flex min-h-12 items-center rounded-lg bg-[color:var(--color-gold)] px-7 font-semibold text-[color:var(--color-abyss)] transition-opacity hover:opacity-90"
      >
        Play now
      </a>

      <H>What helps us most</H>
      <ol className={steps}>
        <li>Play for about 15 minutes, without any preparation.</li>
        <li>Come back the next day and look at what your colony earned.</li>
        <li>
          Open Menu, then Give feedback. Five short questions, in English or
          German. The game turns your answers into a text that you send to the
          person who invited you.
        </li>
      </ol>
      <p>
        Honest beats polite. Tell us where you got stuck, what felt slow and when
        you wanted to stop.
      </p>

      <H>Good to know</H>
      <ul className={list}>
        <li>This is an early version. Numbers and screens will still change.</li>
        <li>You cannot spend real money in this version.</li>
        <li>
          Your progress exists only on your device. Menu, then Back up save gives
          you a code to keep it safe or move it to another device.
        </li>
        <li>
          If something breaks, reload the page first. If it happens again,
          mention it in your feedback or write to <Mail />.
        </li>
      </ul>
    </LegalPage>
  );
}
