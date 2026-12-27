import Link from "next/link";
import { Wordmark } from "./Wordmark";
import { Footer } from "./Footer";

/** Heading inside a legal text. */
export function H({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 pt-4 font-display text-lg font-semibold text-ink">
      {children}
    </h2>
  );
}

/** Address block, identical on every page. */
export function Operator({ country = "Germany" }: { country?: string }) {
  return (
    <address className="not-italic">
      Klahn Consulting
      <br />
      Dennis Klahn
      <br />
      Theresenstraße 36
      <br />
      28203 Bremen
      <br />
      {country}
    </address>
  );
}

export const MAIL = "info@klahn-consulting.de";
export function Mail() {
  return (
    <a href={`mailto:${MAIL}`} className="text-cyan hover:text-cyan-strong">
      {MAIL}
    </a>
  );
}
export function Phone() {
  return (
    <a href="tel:+4915150775565" className="whitespace-nowrap text-cyan hover:text-cyan-strong">
      +49 151 50775565
    </a>
  );
}

type LegalPageProps = {
  title: string;
  children: React.ReactNode;
};

/** Shared layout for imprint, privacy and contact. */
export function LegalPage({ title, children }: LegalPageProps) {
  return (
    <>
      <header className="border-b border-[color:var(--border-cyan)] bg-[color:var(--color-abyss)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-4xl items-center px-5 sm:px-8">
          <Link
            href="/"
            className="rounded-md transition-opacity hover:opacity-80"
            aria-label="Galactic Idle Saga — home"
          >
            <Wordmark />
          </Link>
        </div>
      </header>

      <main id="main" className="mx-auto min-h-[70vh] max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="section-heading text-xs text-cyan" style={{ letterSpacing: "0.24em" }}>
          Galactic Idle Saga
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
          {title}
        </h1>
        <span
          aria-hidden="true"
          className="mt-5 block h-0.5 w-16 bg-[color:var(--color-gold)]"
        />

        <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-soft">
          {children}
        </div>

        <Link
          href="/"
          className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-cyan transition-colors hover:text-cyan-strong"
        >
          <span aria-hidden="true">←</span> Back to home
        </Link>
      </main>

      <Footer />
    </>
  );
}
