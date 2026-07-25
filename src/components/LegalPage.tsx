import Link from "next/link";
import { Wordmark } from "./Wordmark";
import { Footer } from "./Footer";

type LegalPageProps = {
  title: string;
  children: React.ReactNode;
};

/** Simple, clearly-marked placeholder layout for the sub-pages. */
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
          <p className="rounded-md border border-[color:var(--border-cyan)] bg-[color:var(--color-panel)]/50 px-4 py-3 text-sm text-muted">
            This is a placeholder page for the pre-launch concept site. Final
            content will be added before release.
          </p>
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
