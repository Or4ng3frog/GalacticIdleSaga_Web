import type { Metadata } from "next";
import { H, LegalPage, Mail, Operator, Phone } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Imprint / Impressum — Galactic Idle Saga",
  description: "Legal notice for galacticidlesaga.com and the game Galactic Idle Saga.",
  alternates: { canonical: "/imprint" },
};

export default function ImprintPage() {
  return (
    <LegalPage title="Imprint">
      <p>
        This legal notice applies to galacticidlesaga.com and to the game at
        play.galacticidlesaga.com.
      </p>
      <H>Service provider</H>
      <Operator />
      <H>Contact</H>
      <p>
        Phone: <Phone />
        <br />
        Email: <Mail />
      </p>
      <H>VAT</H>
      <p>
        Small business under section 19 of the German VAT Act (UStG). No VAT is
        charged.
      </p>
      <H>Responsible for content under section 18 (2) MStV</H>
      <p>Dennis Klahn, address as above</p>
      <H>Consumer dispute resolution</H>
      <p>
        We are neither willing nor obliged to take part in dispute resolution
        proceedings before a consumer arbitration board.
      </p>

      <section lang="de" className="mt-12 space-y-5 border-t border-[color:var(--border-cyan)] pt-6">
        <h2 className="font-display text-2xl font-bold text-ink">Impressum</h2>
        <p>
          Dieses Impressum gilt für galacticidlesaga.com und für das Spiel unter
          play.galacticidlesaga.com.
        </p>
        <H>Diensteanbieter</H>
        <Operator country="Deutschland" />
        <H>Kontakt</H>
        <p>
          Telefon: <Phone />
          <br />
          E-Mail: <Mail />
        </p>
        <H>Umsatzsteuer</H>
        <p>
          Als Kleinunternehmer nach § 19 Abs. 1 UStG wird keine Umsatzsteuer
          berechnet.
        </p>
        <H>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</H>
        <p>Dennis Klahn, Anschrift wie oben</p>
        <H>Streitbeilegung</H>
        <p>
          Wir sind nicht bereit und nicht verpflichtet, an Verfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </section>
    </LegalPage>
  );
}
