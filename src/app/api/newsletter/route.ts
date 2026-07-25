import { NextResponse } from "next/server";

/**
 * Newsletter signup — Brevo pending list + Automation-driven Double-Opt-In.
 *
 * Brevo's `POST /v3/contacts/doubleOptinConfirmation` endpoint requires a
 * Brevo-managed DOI template and rejects custom templates with "An active DOI
 * template does not exist." We therefore use the documented external-form flow
 * instead: the website only ever writes the address to a *temporary pending
 * list*, and a Brevo Automation owns the rest of the opt-in (confirmation mail,
 * link click, move to the final list, removal from the pending list).
 *
 * Consequences for this route:
 *  - it never adds anyone to the final newsletter list,
 *  - it never sends email itself,
 *  - the Brevo API key is used ONLY here (server-side) and never reaches the
 *    browser,
 *  - raw Brevo responses are never forwarded, and an address that already
 *    exists is answered with the same neutral success as a new one.
 */

export const runtime = "nodejs";

const BREVO_CONTACTS_ENDPOINT = "https://api.brevo.com/v3/contacts";

// A pragmatic RFC-ish check — the real validation is Brevo's + the opt-in mail.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254; // RFC 5321
const MAX_FIELD_LENGTH = 320; // guard against oversized payloads
const REQUEST_TIMEOUT_MS = 8000;

const SUCCESS_MESSAGE =
  "Almost there — please check your inbox and confirm your email address.";

/**
 * Best-effort in-memory rate limit.
 *
 * NOTE: On Vercel's serverless runtime this Map lives per-instance and resets on
 * cold start, so it only throttles bursts that hit the same warm instance — it
 * is a lightweight speed bump, not a global guarantee. For strict, shared limits
 * replace `isRateLimited()` with Vercel KV / Upstash Ratelimit.
 */
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 8;
const rateStore = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateStore.get(ip);
  if (!entry || now > entry.resetAt) {
    rateStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    if (rateStore.size > 5000) {
      for (const [key, value] of rateStore) {
        if (now > value.resetAt) rateStore.delete(key);
      }
    }
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

/**
 * Opt-in diagnostics.
 *
 * When NEWSLETTER_DEBUG === "1" the error responses carry a short, sanitized
 * `debug` string so a failing signup can be diagnosed from the browser without
 * shell access to the deployment logs. It stays OFF unless explicitly enabled,
 * and the payload is always run through `sanitizeDebug()` first.
 */
function isDebugEnabled(): boolean {
  return process.env.NEWSLETTER_DEBUG === "1";
}

const MAX_DEBUG_LENGTH = 300;

/**
 * Strip anything that must never leave the server: the Brevo API key and any
 * full email address (the local part is masked, the domain is kept because it
 * is what makes a delivery problem diagnosable).
 */
function sanitizeDebug(text: string): string {
  let out = text;

  const apiKey = process.env.BREVO_API_KEY;
  if (apiKey && apiKey.length >= 8) {
    out = out.split(apiKey).join("[redacted-api-key]");
  }
  // Any residual key-shaped token (Brevo keys are `xkeysib-…`).
  out = out.replace(/xkeysib-[A-Za-z0-9_-]+/gi, "[redacted-api-key]");
  // Mask the local part of any email address.
  out = out.replace(
    /[^\s@<>"']+@([^\s@<>"']+\.[^\s@<>"']+)/g,
    "[redacted-email]@$1",
  );

  out = out.replace(/\s+/g, " ").trim();
  return out.length > MAX_DEBUG_LENGTH
    ? `${out.slice(0, MAX_DEBUG_LENGTH)}…`
    : out;
}

/** Adds `debugMode` / `debug` to an error body when diagnostics are enabled. */
function withDebug<T extends Record<string, unknown>>(
  body: T,
  debug?: string,
): T & { debugMode?: true; debug?: string } {
  if (!isDebugEnabled()) return body;
  return { ...body, debugMode: true, debug: sanitizeDebug(debug ?? "") };
}

// --- response helpers (each returns a fresh NextResponse) ---
function success() {
  return NextResponse.json(
    { success: true, message: SUCCESS_MESSAGE },
    { status: 200 },
  );
}
function invalidEmail(debug?: string) {
  return NextResponse.json(
    withDebug(
      {
        success: false,
        code: "INVALID_EMAIL",
        message: "Please enter a valid email address.",
      },
      debug,
    ),
    { status: 400 },
  );
}
function rateLimited(debug?: string) {
  return NextResponse.json(
    withDebug(
      {
        success: false,
        code: "RATE_LIMITED",
        message: "Too many requests. Please try again later.",
      },
      debug,
    ),
    { status: 429 },
  );
}
function subscriptionFailed(status: 500 | 502, debug?: string) {
  return NextResponse.json(
    withDebug(
      {
        success: false,
        code: "SUBSCRIPTION_FAILED",
        message: "We could not start your subscription. Please try again later.",
      },
      debug,
    ),
    { status },
  );
}

/**
 * Brevo answers an already-known contact with a 400 `duplicate_parameter`.
 * With `updateEnabled: true` this should not normally happen, but it can still
 * surface (e.g. a race between two submissions), and it must never be used to
 * tell the visitor whether the address was already on file.
 */
function isDuplicateContact(status: number, code: string): boolean {
  return status === 400 && /duplicate|already|exist/i.test(code);
}

export async function POST(req: Request) {
  // 1) Lightweight rate limit (cheap, before any parsing).
  if (isRateLimited(getClientIp(req))) {
    return rateLimited("Rate limited by the in-memory per-instance limiter.");
  }

  // 2) Parse JSON safely.
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return invalidEmail("Request body is not valid JSON.");
  }
  if (typeof payload !== "object" || payload === null) {
    return invalidEmail("Request body is not a JSON object.");
  }

  const { email, company } = payload as Record<string, unknown>;

  // 3) Honeypot: a filled "company" field means a bot — answer success, do
  //    nothing, and never log the value.
  if (typeof company === "string" && company.trim().length > 0) {
    return success();
  }

  // 4) Validate the email server-side (mandatory, independent of the client).
  if (typeof email !== "string" || email.length > MAX_FIELD_LENGTH) {
    return invalidEmail(
      `Field "email" is ${typeof email}, expected a string of at most ${MAX_FIELD_LENGTH} characters.`,
    );
  }
  const normalizedEmail = email.trim().toLowerCase();
  if (
    !normalizedEmail ||
    normalizedEmail.length > MAX_EMAIL_LENGTH ||
    !EMAIL_RE.test(normalizedEmail)
  ) {
    return invalidEmail(
      `Email failed server-side validation (length=${normalizedEmail.length}).`,
    );
  }

  // 5) Validate server configuration (never expose which piece is missing).
  //    Only the pending list is required here — BREVO_FINAL_LIST_ID is consumed
  //    by the Brevo Automation, not by this route.
  const apiKey = process.env.BREVO_API_KEY;
  const pendingListId = Number(process.env.BREVO_PENDING_LIST_ID);
  if (!apiKey || !Number.isInteger(pendingListId) || pendingListId <= 0) {
    console.error(
      "[newsletter] Missing/invalid Brevo configuration (BREVO_API_KEY, BREVO_PENDING_LIST_ID).",
    );
    // Debug reports only *presence/shape*, never the configured values.
    return subscriptionFailed(
      500,
      "Invalid Brevo configuration: " +
        `apiKey=${apiKey ? "set" : "missing"}, ` +
        `pendingListId=${
          Number.isInteger(pendingListId) && pendingListId > 0
            ? "ok"
            : "invalid"
        }.`,
    );
  }

  // 6) Add the contact to the *pending* list only. The Brevo Automation sends
  //    the confirmation email and performs the move to the final list.
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const brevoRes = await fetch(BREVO_CONTACTS_ENDPOINT, {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        email: normalizedEmail,
        listIds: [pendingListId],
        updateEnabled: true,
      }),
      signal: controller.signal,
    });

    // 201 Created (new contact) and 204 No Content (existing contact updated)
    // are both a success for us.
    if (brevoRes.ok) return success();

    // Inspect the error body. Only `code` and `message` are read — the request
    // payload and the API key never reach a log or a response.
    let brevoCode = "";
    let brevoMessage = "";
    try {
      const errorBody = (await brevoRes.json()) as {
        code?: unknown;
        message?: unknown;
      };
      if (typeof errorBody?.code === "string") brevoCode = errorBody.code;
      if (typeof errorBody?.message === "string")
        brevoMessage = errorBody.message;
    } catch {
      /* non-JSON error body — ignore */
    }

    // Duplicate / already-known contact → neutral success (no enumeration).
    if (isDuplicateContact(brevoRes.status, brevoCode)) return success();

    // Safe diagnostic log: debug flag, HTTP status, Brevo code and message only.
    console.error(
      `[newsletter] Brevo contact request failed (debugEnabled=${isDebugEnabled()}, status=${brevoRes.status}, code=${brevoCode || "unknown"}, message=${sanitizeDebug(brevoMessage) || "none"}).`,
    );

    const brevoDebug = `POST /v3/contacts responded ${brevoRes.status} (code=${brevoCode || "unknown"}, message=${brevoMessage || "none"}).`;

    if (brevoRes.status === 429) return rateLimited(brevoDebug);

    return subscriptionFailed(502, brevoDebug);
  } catch (error) {
    const reason =
      error instanceof Error && error.name === "AbortError"
        ? "timeout"
        : "network_error";
    console.error(
      `[newsletter] Brevo contact request error (debugEnabled=${isDebugEnabled()}, status=none, code=${reason}, message=none).`,
    );
    return subscriptionFailed(
      502,
      `POST /v3/contacts did not complete (${reason}, timeout=${REQUEST_TIMEOUT_MS}ms).`,
    );
  } finally {
    clearTimeout(timeout);
  }
}
