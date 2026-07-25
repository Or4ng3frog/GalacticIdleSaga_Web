// TEMPORARY diagnostic — DO NOT COMMIT. Delete after use.
//
// Queries Brevo directly to diagnose a 400 invalid_parameter on the
// doubleOptinConfirmation endpoint. Logs ONLY sanitized, safe fields:
// never the API key, never full HTML, never the full sender address, never
// the submitted test email.
//
// Usage (PowerShell, from the project root):
//   node scripts/brevo-diagnostic.mjs you+test@example.com
// Requires real values in .env.local (git-ignored):
//   BREVO_API_KEY, BREVO_LIST_ID, BREVO_DOI_TEMPLATE_ID, BREVO_DOI_REDIRECT_URL

import { readFileSync } from "node:fs";

// --- tiny .env loader (does not override already-set process.env) ---
for (const file of [".env.local", ".env"]) {
  try {
    for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!m) continue;
      const key = m[1];
      let val = m[2];
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (process.env[key] === undefined) process.env[key] = val;
    }
  } catch {
    /* file may not exist */
  }
}

const API_KEY = process.env.BREVO_API_KEY;
const LIST_ID_RAW = process.env.BREVO_LIST_ID;
const TEMPLATE_ID_RAW = process.env.BREVO_DOI_TEMPLATE_ID;
const REDIRECT_URL = process.env.BREVO_DOI_REDIRECT_URL;
const TEST_EMAIL = process.argv[2] || process.env.TEST_EMAIL;

function fail(msg) {
  console.error(`\n✗ ${msg}`);
  process.exit(1);
}

if (!API_KEY) fail("BREVO_API_KEY missing (put the REAL key in .env.local).");
if (!TEST_EMAIL)
  fail("No test email. Run: node scripts/brevo-diagnostic.mjs you+test@example.com");

const listId = Number(LIST_ID_RAW);
const templateId = Number(TEMPLATE_ID_RAW);
const emailDomain = String(TEST_EMAIL).split("@")[1] || "(none)";

const headers = { accept: "application/json", "api-key": API_KEY };

console.log("=== Brevo diagnostic ===");
console.log(`key present: yes (…${API_KEY.slice(-4)})`);
console.log(`test email domain only: @${emailDomain}`);

// ---------- 1) Template ----------
let doiTemplate = null;
let isActive = null;
let doiUrlTag = "unknown";
try {
  const res = await fetch(
    `https://api.brevo.com/v3/smtp/templates/${templateId}`,
    { headers },
  );
  console.log(`\n[1] GET /smtp/templates/${templateId} -> HTTP ${res.status}`);
  const t = await res.json();
  if (res.ok) {
    isActive = t.isActive;
    doiTemplate = t.doiTemplate;
    const html = typeof t.htmlContent === "string" ? t.htmlContent : "";
    const exact = html.includes("{{ params.DOIurl }}");
    const noSpace = html.includes("{{params.DOIurl}}");
    doiUrlTag = exact ? "yes (exact)" : noSpace ? "spacing-variant only" : "no";
    const senderDomain = t.sender?.email
      ? String(t.sender.email).split("@")[1]
      : "(none)";
    console.log(`    id:            ${t.id}`);
    console.log(`    name:          ${t.name}`);
    console.log(`    isActive:      ${t.isActive}`);
    console.log(`    doiTemplate:   ${t.doiTemplate}`);
    console.log(`    sender domain: @${senderDomain}`);
    console.log(`    {{ params.DOIurl }} present: ${doiUrlTag}`);
  } else {
    console.log(`    error code:    ${t.code ?? "(none)"}`);
    console.log(`    error message: ${t.message ?? "(none)"}`);
  }
} catch (e) {
  console.log(`[1] template request failed: ${e.message}`);
}

// ---------- 2) List ----------
let listVerified = false;
try {
  const res = await fetch(
    `https://api.brevo.com/v3/contacts/lists/${listId}`,
    { headers },
  );
  console.log(`\n[2] GET /contacts/lists/${listId} -> HTTP ${res.status}`);
  const l = await res.json();
  if (res.ok) {
    listVerified = true;
    console.log(`    id:              ${l.id}`);
    console.log(`    name:            ${l.name}`);
    console.log(
      `    totalSubscribers: ${l.totalSubscribers ?? l.uniqueSubscribers ?? "(n/a)"}`,
    );
  } else {
    console.log(`    error code:    ${l.code ?? "(none)"}`);
    console.log(`    error message: ${l.message ?? "(none)"}`);
  }
} catch (e) {
  console.log(`[2] list request failed: ${e.message}`);
}

// ---------- 3) Controlled DOI request ----------
const payload = {
  email: TEST_EMAIL,
  includeListIds: [Number(process.env.BREVO_LIST_ID)],
  redirectionUrl: process.env.BREVO_DOI_REDIRECT_URL,
  templateId: Number(process.env.BREVO_DOI_TEMPLATE_ID),
};

// payload shape checks (no PII printed — email replaced with domain)
console.log("\n[3] payload shape checks:");
console.log(
  `    includeListIds is array of numbers: ${Array.isArray(payload.includeListIds) && payload.includeListIds.every((n) => typeof n === "number" && Number.isFinite(n))} (${JSON.stringify(payload.includeListIds)})`,
);
console.log(`    templateId is number: ${typeof payload.templateId === "number" && Number.isFinite(payload.templateId)} (${payload.templateId})`);
let absUrl = false;
try {
  absUrl = /^https?:\/\//i.test(new URL(payload.redirectionUrl).href);
} catch {
  absUrl = false;
}
console.log(`    redirectionUrl absolute: ${absUrl} (${payload.redirectionUrl})`);
console.log(`    payload keys: ${JSON.stringify(Object.keys(payload))}`);
console.log(`    has 'attributes' field: ${"attributes" in payload}`);

let brevoErrorMessage = "(no error — request succeeded)";
try {
  const res = await fetch(
    "https://api.brevo.com/v3/contacts/doubleOptinConfirmation",
    {
      method: "POST",
      headers: { ...headers, "content-type": "application/json" },
      body: JSON.stringify({ ...payload, email: TEST_EMAIL }),
    },
  );
  console.log(`\n    POST /contacts/doubleOptinConfirmation -> HTTP ${res.status}`);
  const raw = await res.text();
  let body = {};
  try {
    body = raw ? JSON.parse(raw) : {};
  } catch {
    body = { message: raw.slice(0, 300) };
  }
  if (!res.ok) {
    brevoErrorMessage = `HTTP ${res.status} | code=${body.code ?? "(none)"} | message=${body.message ?? "(none)"}`;
    console.log(`    code:    ${body.code ?? "(none)"}`);
    console.log(`    message: ${body.message ?? "(none)"}`);
    if (body.fields) console.log(`    fields:  ${JSON.stringify(body.fields)}`);
  } else {
    brevoErrorMessage = "(none — DOI request accepted)";
    console.log("    success: DOI confirmation request accepted by Brevo.");
  }
} catch (e) {
  brevoErrorMessage = `request failed: ${e.message}`;
  console.log(`\n    DOI request failed: ${e.message}`);
}

// ---------- SUMMARY ----------
console.log("\n=== SUMMARY ===");
console.log(`template id:            ${templateId}`);
console.log(`isActive:               ${isActive}`);
console.log(`doiTemplate:            ${doiTemplate}`);
console.log(
  `DOIurl tag detected:    ${doiUrlTag === "yes (exact)" ? "yes" : doiUrlTag}`,
);
console.log(`list id verified:       ${listVerified ? "yes" : "no"} (id ${listId})`);
console.log(`Brevo error:            ${brevoErrorMessage}`);
