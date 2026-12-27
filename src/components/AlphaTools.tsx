"use client";

import { useEffect, useState } from "react";
import { MAIL } from "./LegalPage";

/** Small live check: can this browser start the game at all? Runs on the device only. */
export function WebglCheck({ ok, bad, wait }: { ok: string; bad: string; wait: string }) {
  const [state, setState] = useState<"wait" | "ok" | "bad">("wait");
  useEffect(() => {
    let works = false;
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      works = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      works = false;
    }
    setState(works ? "ok" : "bad");
  }, []);
  return (
    <p
      role="status"
      className={`rounded-lg border px-4 py-3 font-semibold ${
        state === "bad"
          ? "border-[#ff9d8a] text-[#ffc4b8]"
          : "border-[color:var(--border-cyan)] text-ink"
      }`}
    >
      {state === "wait" ? wait : state === "ok" ? ok : bad}
    </p>
  );
}

/** Rough reading of the browser's own description. The tester can correct every field. */
function guess() {
  const ua = navigator.userAgent;
  const touch = navigator.maxTouchPoints > 1;
  const ios = /iPhone|iPad/.test(ua) || (/Mac/.test(ua) && touch);
  const v = (r: RegExp) => (r.exec(ua)?.[1] ?? "").replace(/_/g, ".");
  const device = /iPhone/.test(ua)
    ? "iPhone"
    : ios
      ? "iPad"
      : /Android/.test(ua)
        ? "Android"
        : /Windows/.test(ua)
          ? "Windows PC"
          : /Mac/.test(ua)
            ? "Mac"
            : "";
  // iPhone and Mac browsers report a frozen system version, so that field stays open there
  const system = /Android/.test(ua) ? `Android ${v(/Android ([\d.]+)/)}` : /Windows/.test(ua) ? "Windows" : "";
  const browser = /Edg/.test(ua)
    ? `Edge ${v(/Edg[A-Za-z]*\/(\d+)/)}`
    : /Firefox|FxiOS/.test(ua)
      ? `Firefox ${v(/(?:Firefox|FxiOS)\/(\d+)/)}`
      : /Chrome|CriOS/.test(ua)
        ? `Chrome ${v(/(?:Chrome|CriOS)\/(\d+)/)}`
        : /Safari/.test(ua)
          ? `Safari ${v(/Version\/([\d.]+)/)}`
          : "";
  return { device, system, browser };
}

export type FormText = {
  device: string;
  system: string;
  browser: string;
  version: string;
  versionHint: string;
  what: string;
  whatHint: string;
  mail: string;
  copy: string;
  copied: string;
  select: string;
  note: string;
  subject: string;
};

/** Feedback without the game: builds a text, the tester sends it by email or copies it. Nothing is sent by itself. */
export function ProblemForm({ t }: { t: FormText }) {
  const [f, setF] = useState({ device: "", system: "", browser: "", version: "", what: "" });
  const [done, setDone] = useState("");
  const [shown, setShown] = useState(false);
  useEffect(() => setF((x) => ({ ...x, ...guess() })), []);
  const text = [
    t.subject,
    `${t.device}: ${f.device || "-"}`,
    `${t.system}: ${f.system || "-"}`,
    `${t.browser}: ${f.browser || "-"}`,
    `${t.version}: ${f.version || "-"}`,
    `${t.what}: ${f.what.trim() || "-"}`,
  ].join("\n");
  const field =
    "mt-1 w-full rounded-lg border border-[color:var(--border-cyan)] bg-[color:var(--color-abyss)] px-3 py-3 text-base text-ink";
  const row = (k: "device" | "system" | "browser" | "version", hint?: string) => (
    <label key={k} htmlFor={`p-${k}`} className="block">
      <span className="font-semibold text-ink">{t[k]}</span>
      <input
        id={`p-${k}`}
        value={f[k]}
        maxLength={60}
        autoComplete="off"
        onChange={(e) => setF({ ...f, [k]: e.target.value })}
        className={field}
      />
      {hint && <span className="mt-1 block text-sm">{hint}</span>}
    </label>
  );
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {row("device")}
        {row("system")}
        {row("browser")}
        {row("version", t.versionHint)}
      </div>
      <label htmlFor="p-what" className="block">
        <span className="font-semibold text-ink">{t.what}</span>
        <textarea
          id="p-what"
          rows={4}
          maxLength={1200}
          value={f.what}
          placeholder={t.whatHint}
          onChange={(e) => setF({ ...f, what: e.target.value })}
          className={field}
        />
      </label>
      <div className="flex flex-wrap gap-3">
        <a
          href={`mailto:${MAIL}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(text)}`}
          className="inline-flex min-h-12 items-center rounded-lg bg-[color:var(--color-gold)] px-6 font-semibold text-[color:var(--color-abyss)] transition-opacity hover:opacity-90"
        >
          {t.mail}
        </a>
        <button
          type="button"
          onClick={() => {
            setShown(true);
            (navigator.clipboard?.writeText(text) ?? Promise.reject()).then(
              () => setDone(t.copied),
              () => setDone(t.select),
            );
          }}
          className="inline-flex min-h-12 items-center rounded-lg border border-[color:var(--border-cyan)] px-6 font-semibold text-ink"
        >
          {t.copy}
        </button>
      </div>
      <p role="status" className="min-h-6 text-ink">
        {done}
      </p>
      {shown && (
        <textarea readOnly aria-label={t.copy} rows={7} value={text} onFocus={(e) => e.target.select()} className={field} />
      )}
      <p className="text-sm">{t.note}</p>
    </div>
  );
}
