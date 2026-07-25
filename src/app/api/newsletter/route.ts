import { NextResponse } from "next/server";

/**
 * Newsletter signup — server-side Brevo Double-Opt-In.
 *
 * The Brevo API key is used ONLY here (server-side) and is never sent to the
 * browser. We never return raw Brevo responses, and we never reveal whether an
 * address already exists (duplicate states are answered with a neutral success).
 */

export const runtime = "nodejs";

const BREVO_DOI_ENDPOINT =
  "https://api.brevo.com/v3/contacts/doubleOptinConfirmation";

// A pragmatic RFC-ish check — the real validation is Brevo's + the DOI email.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254; // RFC 5321
const MAX_FIELD_LENGTH = 320; // guard against oversized payloads
const REQUEST_TIMEOUT_MS = 8000;

const SUCCESS_MESSAGE =
  "Please check your inbox and confirm your subscription.";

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
  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);
  const templateId = Number(process.env.BREVO_DOI_TEMPLATE_ID);
  const redirectionUrl = process.env.BREVO_DOI_REDIRECT_URL;
  if (
    !apiKey ||
    !Number.isInteger(listId) ||
    listId <= 0 ||
    !Number.isInteger(templateId) ||
    templateId <= 0 ||
    !redirectionUrl
  ) {
    console.error(
      "[newsletter] Missing/invalid Brevo configuration (BREVO_API_KEY, BREVO_LIST_ID, BREVO_DOI_TEMPLATE_ID, BREVO_DOI_REDIRECT_URL).",
    );
    // Debug reports only *presence/shape*, never the configured values.
    return subscriptionFailed(
      500,
      "Invalid Brevo configuration: " +
        `apiKey=${apiKey ? "set" : "missing"}, ` +
        `listId=${Number.isInteger(listId) && listId > 0 ? "ok" : "invalid"}, ` +
        `templateId=${Number.isInteger(templateId) && templateId > 0 ? "ok" : "invalid"}, ` +
        `redirectUrl=${redirectionUrl ? "set" : "missing"}.`,
    );
  }

  // 6) Call Brevo's Double-Opt-In endpoint.
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const brevoRes = await fetch(BREVO_DOI_ENDPOINT, {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        email: normalizedEmail,
        includeListIds: [listId],
        templateId,
        redirectionUrl,
      }),
      signal: controller.signal,
    });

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
    if (brevoRes.status === 400 && /duplicate|already|exist/i.test(brevoCode)) {
      return success();
    }

    // Safe diagnostic log: debug flag, HTTP status, Brevo code and message only.
    console.error(
      `[newsletter] Brevo request failed (debugEnabled=${isDebugEnabled()}, status=${brevoRes.status}, code=${brevoCode || "unknown"}, message=${sanitizeDebug(brevoMessage) || "none"}).`,
    );

    const brevoDebug = `Brevo responded ${brevoRes.status} (code=${brevoCode || "unknown"}, message=${brevoMessage || "none"}).`;

    if (brevoRes.status === 429) return rateLimited(brevoDebug);

    return subscriptionFailed(502, brevoDebug);
  } catch (error) {
    const reason =
      error instanceof Error && error.name === "AbortError"
        ? "timeout"
        : "network_error";
    console.error(
      `[newsletter] Brevo request error (debugEnabled=${isDebugEnabled()}, status=none, code=${reason}, message=none).`,
    );
    return subscriptionFailed(
      502,
      `Brevo request did not complete (${reason}, timeout=${REQUEST_TIMEOUT_MS}ms).`,
    );
  } finally {
    clearTimeout(timeout);
  }
}
