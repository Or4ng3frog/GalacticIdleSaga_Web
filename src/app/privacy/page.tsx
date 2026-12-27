import type { Metadata } from "next";
import { H, LegalPage, Mail, Operator, Phone } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy / Datenschutz — Galactic Idle Saga",
  description:
    "How galacticidlesaga.com and the game Galactic Idle Saga handle personal data.",
  alternates: { canonical: "/privacy" },
};

const link = "text-cyan underline underline-offset-2 hover:text-cyan-strong";
const list = "list-disc space-y-2 pl-5";

function Authority() {
  return (
    <address className="not-italic">
      Der Landesbeauftragte für Datenschutz und Informationsfreiheit der Freien
      Hansestadt Bremen
      <br />
      Georgstraße 122-124, 27570 Bremerhaven
      <br />
      <a href="mailto:office@datenschutz.bremen.de" className={link}>
        office@datenschutz.bremen.de
      </a>
    </address>
  );
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <p>
        This policy covers galacticidlesaga.com and the game at
        play.galacticidlesaga.com.{" "}
        <a href="#de" lang="de" className={link}>
          Zur deutschen Fassung
        </a>
      </p>

      <H>1. Controller</H>
      <Operator />
      <p>
        Email: <Mail />, phone: <Phone />
      </p>

      <H>2. Hosting and server logs</H>
      <p>
        Both sites are hosted by Vercel Inc., 440 N Barranca Avenue #4133,
        Covina, CA 91723, USA. When you open a page, Vercel processes your IP
        address, the time, the requested file, the referring page and details of
        your browser and operating system. This is technically necessary to
        deliver the site and keep it secure. The legal basis is our legitimate
        interest in a stable and secure service (Art. 6 (1) (f) GDPR). Logs are
        deleted as soon as they are no longer needed for this purpose. Fonts are
        delivered from our own site.
      </p>

      <H>3. Waitlist</H>
      <p>
        If you join the waitlist, we use your email address to tell you about
        the development and launch of Galactic Idle Saga. The waitlist is for
        people aged 16 and over.
      </p>
      <ul className={list}>
        <li>
          We use double opt-in: you first receive an email with a confirmation
          link. Only after you click it do we add you to the waitlist.
        </li>
        <li>
          We store your email address and the times of your sign-up and
          confirmation, so we can prove your consent.
        </li>
        <li>
          Emails are sent through Brevo (Sendinblue SAS, 17 rue Salneuve, 75017
          Paris, France), which processes the data on our behalf.
        </li>
        <li>
          The legal basis is your consent (Art. 6 (1) (a) GDPR). You can withdraw
          it at any time with the link in every email or by writing to us. This
          does not affect processing that took place before.
        </li>
        <li>
          We keep your address until you unsubscribe or the waitlist is no longer
          needed. Unconfirmed addresses are deleted after three months at the
          latest.
        </li>
      </ul>

      <H>4. Google Analytics</H>
      <p>
        Only if you agree in the banner do we load Google Analytics 4 on
        galacticidlesaga.com, a service of Google Ireland Limited, Gordon House,
        Barrow Street, Dublin 4, Ireland. It sets cookies and records which pages
        you visit, what you click, your approximate region, your device and how
        you reached us. We use this to improve the site and to see which
        advertising works.
      </p>
      <p>
        The legal basis is your consent (section 25 (1) TDDDG and Art. 6 (1) (a)
        GDPR). You can change your choice at any time with the Cookie Settings
        link in the footer. Google deletes user-level data after 14 months at the
        latest. If you decline, Google Analytics is not loaded.
      </p>

      <H>5. Storage on your device</H>
      <p>
        We store your analytics choice in your browser (local storage, entry
        gis_analytics_consent). This is strictly necessary to respect your choice
        (section 25 (2) no. 2 TDDDG).
      </p>

      <H>6. The game at play.galacticidlesaga.com</H>
      <ul className={list}>
        <li>You can play without an account, a name or an email address.</li>
        <li>
          Your progress, settings, playtime and the last technical errors are
          stored only in your browser, because the game cannot save your progress
          or show its log without them (section 25 (2) no. 2 TDDDG). They are not
          sent to us. You can delete them in the game menu with
          Start over or by clearing your browser data.
        </li>
        <li>The game contains no analytics and no advertising.</li>
        <li>
          The feedback form only prepares a text on your device: your answers,
          device type, playtime, progress, frame rate and technical errors. You
          see it in full before you send it, and we receive it only if you send
          it to us yourself. We then use it to improve the game
          (Art. 6 (1) (f) GDPR).
        </li>
      </ul>

      <H>7. Contacting us</H>
      <p>
        If you write to us or call, we use your details to answer you (Art. 6 (1)
        (b) or (f) GDPR) and delete them once the matter is closed, unless the
        law requires us to keep them.
      </p>

      <H>8. Transfers outside the EU</H>
      <p>
        Vercel and Google may process data in the USA. These transfers rely on
        the EU-US Data Privacy Framework where the company is certified, and
        otherwise on the standard contractual clauses of the European Commission.
      </p>

      <H>9. Your rights</H>
      <p>
        You have the right to access, correction, deletion, restriction of
        processing and data portability. You can object to processing that is
        based on our legitimate interests, and you can withdraw consent at any
        time. An email to <Mail /> is enough. You can also complain to a data
        protection authority, for example the one responsible for us:
      </p>
      <Authority />
      <p>
        You are not obliged to give us any data, and we do not use automated
        decision-making.
      </p>
      <p className="text-sm text-muted">Last updated: December 2026</p>

      <section
        id="de"
        lang="de"
        className="mt-12 scroll-mt-20 space-y-5 border-t border-[color:var(--border-cyan)] pt-6"
      >
        <h2 className="font-display text-2xl font-bold text-ink">
          Datenschutzerklärung
        </h2>
        <p>
          Diese Erklärung gilt für galacticidlesaga.com und für das Spiel unter
          play.galacticidlesaga.com.
        </p>

        <H>1. Verantwortlicher</H>
        <Operator country="Deutschland" />
        <p>
          E-Mail: <Mail />, Telefon: <Phone />
        </p>

        <H>2. Hosting und Server-Protokolle</H>
        <p>
          Beide Seiten werden von der Vercel Inc., 440 N Barranca Avenue #4133,
          Covina, CA 91723, USA, bereitgestellt. Beim Aufruf verarbeitet Vercel
          deine IP-Adresse, den Zeitpunkt, die abgerufene Datei, die zuvor
          besuchte Seite sowie Angaben zu Browser und Betriebssystem. Das ist
          technisch nötig, um die Seite auszuliefern und zu schützen.
          Rechtsgrundlage ist unser berechtigtes Interesse an einem stabilen und
          sicheren Angebot (Art. 6 Abs. 1 lit. f DSGVO). Protokolle werden
          gelöscht, sobald sie dafür nicht mehr gebraucht werden. Schriften laden
          wir von unserer eigenen Seite.
        </p>

        <H>3. Warteliste</H>
        <p>
          Wenn du dich in die Warteliste einträgst, nutzen wir deine
          E-Mail-Adresse, um dich über Entwicklung und Start von Galactic Idle
          Saga zu informieren. Die Warteliste richtet sich an Personen ab 16
          Jahren.
        </p>
        <ul className={list}>
          <li>
            Wir verwenden das Double-Opt-in-Verfahren: Du erhältst zuerst eine
            E-Mail mit einem Bestätigungslink. Erst nach dem Klick nehmen wir
            dich in die Warteliste auf.
          </li>
          <li>
            Wir speichern deine E-Mail-Adresse sowie die Zeitpunkte von Anmeldung
            und Bestätigung, um deine Einwilligung nachweisen zu können.
          </li>
          <li>
            Der Versand läuft über Brevo (Sendinblue SAS, 17 rue Salneuve, 75017
            Paris, Frankreich). Brevo verarbeitet die Daten in unserem Auftrag.
          </li>
          <li>
            Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).
            Du kannst sie jederzeit über den Link in jeder E-Mail oder per
            Nachricht an uns widerrufen. Die Verarbeitung bis zum Widerruf bleibt
            rechtmäßig.
          </li>
          <li>
            Wir speichern deine Adresse, bis du dich abmeldest oder die Warteliste
            nicht mehr gebraucht wird. Nicht bestätigte Adressen löschen wir
            spätestens nach drei Monaten.
          </li>
        </ul>

        <H>4. Google Analytics</H>
        <p>
          Nur wenn du im Hinweisfenster zustimmst, laden wir auf
          galacticidlesaga.com Google Analytics 4, einen Dienst der Google
          Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Der
          Dienst setzt Cookies und erfasst besuchte Seiten, Klicks, deine
          ungefähre Region, dein Gerät und wie du zu uns gekommen bist. So
          verbessern wir die Seite und sehen, welche Werbung wirkt.
        </p>
        <p>
          Rechtsgrundlage ist deine Einwilligung (§ 25 Abs. 1 TDDDG und Art. 6
          Abs. 1 lit. a DSGVO). Du kannst deine Wahl jederzeit unter „Cookie
          Settings“ am Seitenende ändern. Nutzerbezogene Daten löscht Google
          spätestens nach 14 Monaten. Lehnst du ab, wird Google Analytics nicht
          geladen.
        </p>

        <H>5. Speicherung auf deinem Gerät</H>
        <p>
          Deine Entscheidung zu Google Analytics speichern wir in deinem Browser
          (Local Storage, Eintrag gis_analytics_consent). Das ist unbedingt
          erforderlich, um deine Wahl zu beachten (§ 25 Abs. 2 Nr. 2 TDDDG).
        </p>

        <H>6. Das Spiel unter play.galacticidlesaga.com</H>
        <ul className={list}>
          <li>Du kannst ohne Konto, Namen und E-Mail-Adresse spielen.</li>
          <li>
            Spielstand, Einstellungen, Spielzeit und die letzten technischen
            Fehler werden nur in deinem Browser gespeichert, weil das Spiel sonst
            weder speichern noch sein Logbuch zeigen kann (§ 25 Abs. 2 Nr. 2
            TDDDG). Sie werden nicht an uns übertragen. Du löschst sie im
            Spielmenü mit „Start over“ oder über die Browserdaten.
          </li>
          <li>Das Spiel enthält keine Analyse-Dienste und keine Werbung.</li>
          <li>
            Das Feedback-Formular bereitet nur einen Text auf deinem Gerät vor:
            deine Antworten, Gerätetyp, Spielzeit, Fortschritt, Bildrate und
            technische Fehler. Du siehst ihn vollständig, bevor du ihn abschickst,
            und wir erhalten ihn erst, wenn du ihn uns selbst schickst. Wir nutzen
            ihn dann, um das Spiel zu verbessern (Art. 6 Abs. 1 lit. f DSGVO).
          </li>
        </ul>

        <H>7. Kontakt</H>
        <p>
          Wenn du uns schreibst oder anrufst, nutzen wir deine Angaben, um dir zu
          antworten (Art. 6 Abs. 1 lit. b oder f DSGVO). Wir löschen sie, wenn
          dein Anliegen erledigt ist und keine gesetzliche Aufbewahrungspflicht
          besteht.
        </p>

        <H>8. Übermittlung in Länder außerhalb der EU</H>
        <p>
          Vercel und Google können Daten in den USA verarbeiten. Grundlage ist
          das EU-US Data Privacy Framework, soweit das Unternehmen zertifiziert
          ist, andernfalls die Standardvertragsklauseln der EU-Kommission.
        </p>

        <H>9. Deine Rechte</H>
        <p>
          Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung
          der Verarbeitung und Datenübertragbarkeit. Du kannst einer Verarbeitung
          widersprechen, die auf unseren berechtigten Interessen beruht, und
          Einwilligungen jederzeit widerrufen. Eine E-Mail an <Mail /> genügt.
          Außerdem kannst du dich bei einer Datenschutzbehörde beschweren, zum
          Beispiel bei der für uns zuständigen:
        </p>
        <Authority />
        <p>
          Du bist nicht verpflichtet, uns Daten zu geben. Eine automatisierte
          Entscheidungsfindung findet nicht statt.
        </p>
        <p className="text-sm text-muted">Stand: Dezember 2026</p>
      </section>
    </LegalPage>
  );
}
