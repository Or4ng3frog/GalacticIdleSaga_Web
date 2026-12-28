import Image from "next/image";
import Link from "next/link";
import { ProblemForm, WebglCheck, type FormText } from "./AlphaTools";
import { H, LegalPage, Mail } from "./LegalPage";

const PLAY = "https://play.galacticidlesaga.com/";
const list = "list-disc space-y-2 pl-5";
const steps = "list-decimal space-y-2 pl-5 marker:text-gold";
const link = "text-cyan underline underline-offset-2 hover:text-cyan-strong";

/** Drawn, simplified steps. Labels match the wording on the phone. */
function Step({ n, w, icon }: { n: number; w: [string, string, string, string]; icon: string }) {
  const box = { fill: "#14264a", stroke: "#35598f" };
  const txt = { fill: "#eef5ff", fontSize: 15, fontFamily: "system-ui, sans-serif" };
  const share = (x: number, y: number) => (
    <path
      d={`M${x} ${y}v-13m-5 5 5-5 5 5M${x - 5} ${y - 4}h-3v13h16v-13h-3`}
      fill="none"
      stroke="#7cc8ff"
      strokeWidth="2"
    />
  );
  return (
    <svg viewBox="0 0 240 132" className="w-full rounded-lg bg-[#0a1730]" aria-hidden="true">
      {n === 0 && (
        <>
          <rect x="14" y="76" width="164" height="38" rx="19" {...box} />
          <text x="96" y="100" textAnchor="middle" {...txt} fontSize={12}>
            galacticidlesaga.com
          </text>
          <circle cx="206" cy="95" r="19" {...box} />
          {[-7, 0, 7].map((d) => (
            <circle key={d} cx={206 + d} cy="95" r="2.4" fill="#eef5ff" />
          ))}
          <circle cx="206" cy="95" r="25" fill="none" stroke="#ffc061" strokeWidth="3" />
        </>
      )}
      {n === 1 && (
        <>
          <rect x="30" y="42" width="180" height="48" rx="14" {...box} />
          {share(56, 68)}
          <text x="82" y="71" {...txt}>
            {w[0]}
          </text>
          <rect x="24" y="36" width="192" height="60" rx="18" fill="none" stroke="#ffc061" strokeWidth="3" />
        </>
      )}
      {n === 2 && (
        <>
          <rect x="14" y="42" width="212" height="48" rx="14" {...box} />
          <rect x="28" y="56" width="20" height="20" rx="5" fill="none" stroke="#7cc8ff" strokeWidth="2" />
          <path d="M38 61v10m-5-5h10" stroke="#7cc8ff" strokeWidth="2" />
          <text x="60" y="71" {...txt}>
            {w[1]}
          </text>
          <rect x="8" y="36" width="224" height="60" rx="18" fill="none" stroke="#ffc061" strokeWidth="3" />
        </>
      )}
      {n === 3 && (
        <>
          <rect x="158" y="14" width="70" height="30" rx="15" fill="#ffc061" />
          <text x="193" y="34" textAnchor="middle" fill="#1c1200" fontSize={w[3].length > 6 ? 11 : 15} fontWeight="700" fontFamily="system-ui, sans-serif">
            {w[3]}
          </text>
          <rect x="14" y="66" width="212" height="44" rx="14" {...box} />
          <text x="28" y="93" {...txt} fontSize={14}>
            {w[2]}
          </text>
          <rect x="174" y="76" width="42" height="24" rx="12" fill="#3ccf83" />
          <circle cx="204" cy="88" r="10" fill="#fff" />
        </>
      )}
      {n === 4 && (
        <>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={24 + i * 72} y="24" width="48" height="48" rx="12" fill="#1a2f58" />
          ))}
          <image href={icon} x="96" y="24" width="48" height="48" clipPath="inset(0 round 11px)" />
          <text x="120" y="92" textAnchor="middle" {...txt} fontSize={12}>
            Galactic Idle
          </text>
          <rect x="89" y="17" width="62" height="62" rx="17" fill="none" stroke="#ffc061" strokeWidth="3" />
        </>
      )}
    </svg>
  );
}

type Text = {
  title: string;
  other: [string, string];
  intro: string;
  alts: string[];
  ios: string;
  iosLead: React.ReactNode;
  labels: [string, string, string, string];
  steps: string[];
  iosWhy: string;
  missing: string;
  missingList: string[];
  move: string;
  moveLead: string;
  moveList: string[];
  moveEnd: string;
  pc: string;
  pcText: string;
  play: string;
  help: string;
  helpList: string[];
  honest: string;
  gl: string;
  check: { ok: string; bad: string; wait: string };
  glList: string[];
  problem: string;
  problemLead: string;
  form: FormText;
  good: string;
  goodList: React.ReactNode[];
};

const SAFARI = (
  <a href={PLAY} className={link}>
    play.galacticidlesaga.com
  </a>
);

const SAFARI_DE = (
  <a href={`${PLAY}?lang=de`} className={link}>
    play.galacticidlesaga.com
  </a>
);

export const EN: Text = {
  title: "Welcome to the closed alpha",
  other: ["Deutsch", "/alpha/de"],
  intro:
    "Thank you for testing Galactic Idle Saga. You rebuild a lost colony, lead a team of heroes and open the Nexus Gate to new worlds. It runs in your browser, with no account and no download. Play in English or German and switch at any time, on the start screen or in the menu.",
  alts: ["The colony around the Nexus Core", "A battle against a planet boss", "Choosing a world at the Nexus Gate"],
  ios: "On iPhone and iPad",
  iosLead: (
    <>
      Put the game on your Home Screen before you play. Open {SAFARI} in Safari, then follow these steps.
    </>
  ),
  labels: ["Share", "Add to Home Screen", "Open as Web App", "Add"],
  steps: [
    "Tap the three dots next to the address. On older versions, the Share button is right in the toolbar.",
    "Tap Share.",
    "Scroll down and tap Add to Home Screen. You may have to tap View More first.",
    "Leave Open as Web App switched on, if you see it, and tap Add.",
    "Start the game from its new icon and play only there.",
  ],
  iosWhy:
    "The icon has its own save, and Safari can delete saves of sites you have not opened for a while.",
  missing: "Add to Home Screen is not there?",
  missingList: [
    "Check that you are in Safari. Links from chats often open inside that app. Copy the address and paste it into Safari.",
    "Leave private browsing. Saves are lost there as soon as you close the tab.",
    "In the Share menu, scroll to the very end and tap Edit Actions. You can add the entry there.",
    "Still missing? Play in Safari and copy your save code from time to time: Menu, then Back up save.",
  ],
  move: "Already started in Safari?",
  moveLead: "You can take your progress with you.",
  moveList: [
    "In Safari, open Menu, then Back up save, and tap Copy code.",
    "Add the game to your Home Screen and start it from the icon.",
    "Wake the Nexus Core, then open Menu, Back up save.",
    "Paste the code under Load code and tap Replace save twice.",
  ],
  moveEnd: "Then play only from the icon. The game in Safari does not follow along.",
  pc: "On Android and computers",
  pcText:
    "Open the game in a current version of Chrome, Edge or Firefox and start playing. On a computer it looks best in a tall, narrow window.",
  play: "Play now",
  help: "What helps us most",
  helpList: [
    "Play for about 15 minutes, without any preparation.",
    "Come back the next day and look at what your colony earned.",
    "Open Menu, then Give feedback. Five short questions, in English or German. The game turns your answers into a text that you send to the person who invited you.",
  ],
  honest: "Honest beats polite. Tell us where you got stuck, what felt slow and when you wanted to stop.",
  gl: "The game does not start?",
  check: {
    wait: "Checking 3D graphics in this browser",
    ok: "This browser can show the 3D graphics the game needs.",
    bad: "This browser cannot show the 3D graphics (WebGL) the game needs right now.",
  },
  glList: [
    "Update your browser and system, then restart the device.",
    "On a computer, switch on hardware acceleration in the browser settings and restart the browser.",
    "On iPhone, switch off Lockdown Mode for this site if you use it. It can block 3D graphics.",
    "Try a different browser or device. If nothing helps, tell us below.",
  ],
  problem: "Report a problem without the game",
  problemLead: "This works even if the game never starts. Please check the first fields and describe what happened.",
  form: {
    device: "Device",
    system: "System version",
    browser: "Browser",
    version: "Game version",
    versionHint: "At the bottom of the game menu. Leave it empty if the game doesn't start.",
    what: "What happened?",
    whatHint: "What did you do last, what did you see, what did you expect?",
    mail: "Write email",
    copy: "Copy text",
    copied: "Copied. Paste it into a message to the person who invited you.",
    select: "Select the text below and copy it by hand.",
    note: "Nothing is sent by itself. Your email app opens with the text, and you decide whether to send it.",
    subject: "Galactic Idle Saga: problem report",
  },
  good: "Good to know",
  goodList: [
    "This is an early version. Numbers and screens will still change.",
    "You cannot spend real money in this version.",
    "Your progress exists only on your device. Menu, then Back up save gives you a code to keep it safe.",
    <>
      Questions? Write to <Mail />.
    </>,
  ],
};

export const DE: Text = {
  title: "Willkommen zur geschlossenen Alpha",
  other: ["English", "/alpha"],
  intro:
    "Danke, dass du Galactic Idle Saga testest. Du baust eine verlorene Kolonie wieder auf, führst ein Team von Helden und öffnest das Nexus-Tor zu neuen Welten. Das Spiel läuft im Browser, ohne Konto und ohne Download. Du kannst es auf Deutsch oder Englisch spielen und jederzeit wechseln: oben auf dem Startbildschirm oder im Menü.",
  alts: ["Die Kolonie rund um den Nexuskern", "Ein Kampf gegen einen Planetenboss", "Auswahl einer Welt am Nexus-Tor"],
  ios: "Auf iPhone und iPad",
  iosLead: (
    <>
      Leg das Spiel auf den Home-Bildschirm, bevor du spielst. Öffne {SAFARI_DE} in Safari und geh dann so vor.
    </>
  ),
  labels: ["Teilen", "Zum Home-Bildschirm", "Als Web-App öffnen", "Hinzufügen"],
  steps: [
    "Tippe auf die drei Punkte neben der Adresse. In älteren Versionen liegt „Teilen“ direkt in der Leiste.",
    "Tippe auf „Teilen“.",
    "Scrolle nach unten und tippe auf „Zum Home-Bildschirm“. Eventuell musst du vorher auf „Mehr anzeigen“ tippen.",
    "Lass „Als Web-App öffnen“ eingeschaltet, falls du es siehst, und tippe auf „Hinzufügen“.",
    "Starte das Spiel über das neue Symbol und spiele nur noch dort.",
  ],
  iosWhy:
    "Das Symbol hat einen eigenen Spielstand. Safari kann Spielstände von Seiten löschen, die du eine Weile nicht geöffnet hast.",
  missing: "„Zum Home-Bildschirm“ fehlt?",
  missingList: [
    "Prüfe, ob du wirklich in Safari bist. Links aus Chats öffnen sich oft in der jeweiligen App. Kopiere die Adresse und füge sie in Safari ein.",
    "Verlasse das private Surfen. Dort ist der Spielstand weg, sobald du den Tab schließt.",
    "Scrolle im Teilen-Menü ganz nach unten und tippe auf „Aktionen bearbeiten“. Dort lässt sich der Eintrag hinzufügen.",
    "Fehlt er weiterhin? Dann spiel in Safari und kopiere ab und zu deinen Sicherungscode: Menü, dann „Spielstand sichern“.",
  ],
  move: "Schon in Safari angefangen?",
  moveLead: "Du kannst deinen Fortschritt mitnehmen.",
  moveList: [
    "Öffne in Safari im Spiel das Menü, dann „Spielstand sichern“, und tippe auf „Code kopieren“.",
    "Leg das Spiel auf den Home-Bildschirm und starte es über das Symbol.",
    "Weck den Nexuskern und öffne wieder das Menü, dann „Spielstand sichern“.",
    "Füge den Code unter „Code laden“ ein und tippe zweimal auf „Spielstand ersetzen“.",
  ],
  moveEnd: "Spiel danach nur noch über das Symbol. Der Stand in Safari läuft nicht mit.",
  pc: "Auf Android und am Computer",
  pcText:
    "Öffne das Spiel in einer aktuellen Version von Chrome, Edge oder Firefox und leg los. Am Computer sieht es in einem hohen, schmalen Fenster am besten aus.",
  play: "Jetzt spielen",
  help: "Was uns am meisten hilft",
  helpList: [
    "Spiel etwa 15 Minuten, ohne Vorbereitung.",
    "Schau am nächsten Tag wieder rein und sieh nach, was deine Kolonie verdient hat.",
    "Öffne das Menü, dann „Feedback geben“. Es sind fünf kurze Fragen. Das Spiel macht aus deinen Antworten einen Text, den du an die Person schickst, die dich eingeladen hat.",
  ],
  honest: "Ehrlich hilft mehr als höflich. Schreib, wo du hängen geblieben bist, was zäh war und wann du aufhören wolltest.",
  gl: "Das Spiel startet nicht?",
  check: {
    wait: "3D-Grafik in diesem Browser wird geprüft",
    ok: "Dieser Browser kann die 3D-Grafik anzeigen, die das Spiel braucht.",
    bad: "Dieser Browser kann die nötige 3D-Grafik (WebGL) gerade nicht anzeigen.",
  },
  glList: [
    "Aktualisiere Browser und System und starte das Gerät neu.",
    "Schalte am Computer die Hardwarebeschleunigung in den Browser-Einstellungen ein und starte den Browser neu.",
    "Falls du auf dem iPhone den Blockierungsmodus nutzt, schalte ihn für diese Seite aus. Er kann 3D-Grafik sperren.",
    "Probier einen anderen Browser oder ein anderes Gerät. Hilft nichts, melde dich über das Formular.",
  ],
  problem: "Problem ohne das Spiel melden",
  problemLead: "Das geht auch, wenn das Spiel gar nicht startet. Prüfe bitte die ersten Felder und beschreib, was passiert ist.",
  form: {
    device: "Gerät",
    system: "Systemversion",
    browser: "Browser",
    version: "Spielversion",
    versionHint: "Steht im Spiel unten im Menü. Lass das Feld leer, wenn das Spiel nicht startet.",
    what: "Was ist passiert?",
    whatHint: "Was hast du zuletzt getan, was hast du gesehen, was hast du erwartet?",
    mail: "E-Mail schreiben",
    copy: "Text kopieren",
    copied: "Kopiert. Füge den Text in eine Nachricht an die Person ein, die dich eingeladen hat.",
    select: "Markiere den Text unten und kopiere ihn von Hand.",
    note: "Von selbst wird nichts gesendet. Dein E-Mail-Programm öffnet sich mit dem Text, und du entscheidest, ob du ihn abschickst.",
    subject: "Galactic Idle Saga: Problem",
  },
  good: "Gut zu wissen",
  goodList: [
    "Das ist eine frühe Version. Werte und Ansichten ändern sich noch.",
    "Echtes Geld kannst du in dieser Version nicht ausgeben.",
    "Dein Fortschritt liegt nur auf deinem Gerät. Über Menü, dann „Spielstand sichern“ bekommst du einen Code zum Sichern.",
    <>
      Fragen? Schreib an <Mail />.
    </>,
  ],
};

const SHOTS = ["colony", "boss-battle", "gate-worlds"];

export function AlphaGuide({ t, lang }: { t: Text; lang: "en" | "de" }) {
  return (
    <div lang={lang}>
      <LegalPage title={t.title}>
        <p>
          <Link href={t.other[1]} hrefLang={lang === "en" ? "de" : "en"} className={link}>
            {t.other[0]}
          </Link>
        </p>
        <p>{t.intro}</p>
        <div className="grid grid-cols-3 gap-2 sm:max-w-xl sm:gap-4">
          {SHOTS.map((src, i) => (
            <Image
              key={src}
              src={`/images/game/${src}.webp`}
              alt={t.alts[i]}
              width={402}
              height={804}
              sizes="(min-width: 640px) 190px, 33vw"
              className="rounded-lg border border-[color:var(--border-cyan)]"
            />
          ))}
        </div>

        <H id="iphone">{t.ios}</H>
        <p>{t.iosLead}</p>
        <ol className="grid gap-5 sm:grid-cols-2">
          {t.steps.map((s, i) => (
            <li key={s} className="space-y-2">
              <Step n={i} w={t.labels} icon="/images/game/icon.png" />
              <p>
                <span className="font-semibold text-gold">{i + 1}. </span>
                {s}
              </p>
            </li>
          ))}
        </ol>
        <p>{t.iosWhy}</p>

        <H id="missing">{t.missing}</H>
        <ul className={list}>{t.missingList.map((x) => <li key={x}>{x}</li>)}</ul>

        <H id="move">{t.move}</H>
        <p>{t.moveLead}</p>
        <ol className={steps}>{t.moveList.map((x) => <li key={x}>{x}</li>)}</ol>
        <p>{t.moveEnd}</p>

        <H id="android">{t.pc}</H>
        <p>{t.pcText}</p>
        <a
          href={`${PLAY}?lang=${lang}`}
          className="inline-flex min-h-12 items-center rounded-lg bg-[color:var(--color-gold)] px-7 font-semibold text-[color:var(--color-abyss)] transition-opacity hover:opacity-90"
        >
          {t.play}
        </a>

        <H id="feedback">{t.help}</H>
        <ol className={steps}>{t.helpList.map((x) => <li key={x}>{x}</li>)}</ol>
        <p>{t.honest}</p>

        <H id="help">{t.gl}</H>
        <WebglCheck {...t.check} />
        <ul className={list}>{t.glList.map((x) => <li key={x}>{x}</li>)}</ul>

        <H id="problem">{t.problem}</H>
        <p>{t.problemLead}</p>
        <ProblemForm t={t.form} />

        <H>{t.good}</H>
        <ul className={list}>
          {t.goodList.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      </LegalPage>
    </div>
  );
}
