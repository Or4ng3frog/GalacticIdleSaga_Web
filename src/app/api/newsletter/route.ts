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

// --- response helpers (each returns a fresh NextResponse) ---
function success() {
  return NextResponse.json(
    { success: true, message: SUCCESS_MESSAGE },
    { status: 200 },
  );
}
function invalidEmail() {
  return NextResponse.json(
    {
      success: false,
      code: "INVALID_EMAIL",
      message: "Please enter a valid email address.",
    },
    { status: 400 },
  );
}
function rateLimited() {
  return NextResponse.json(
    {
      success: false,
      code: "RATE_LIMITED",
      message: "Too many requests. Please try again later.",
    },
    { status: 429 },
  );
}
function subscriptionFailed(status: 500 | 502) {
  return NextResponse.json(
    {
      success: false,
      code: "SUBSCRIPTION_FAILED",
      message: "We could not start your subscription. Please try again later.",
    },
    { status },
  );
}

export async function POST(req: Request) {
  // 1) Lightweight rate limit (cheap, before any parsing).
  if (isRateLimited(getClientIp(req))) return rateLimited();

  // 2) Parse JSON safely.
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return invalidEmail();
  }
  if (typeof payload !== "object" || payload === null) return invalidEmail();

  const { email, company } = payload as Record<string, unknown>;

  // 3) Honeypot: a filled "company" field means a bot — answer success, do
  //    nothing, and never log the value.
  if (typeof company === "string" && company.trim().length > 0) {
    return success();
  }

  // 4) Validate the email server-side (mandatory, independent of the client).
  if (typeof email !== "string" || email.length > MAX_FIELD_LENGTH) {
    return invalidEmail();
  }
  const normalizedEmail = email.trim().toLowerCase();
  if (
    !normalizedEmail ||
    normalizedEmail.length > MAX_EMAIL_LENGTH ||
    !EMAIL_RE.test(normalizedEmail)
  ) {
    return invalidEmail();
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
    return subscriptionFailed(500);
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

    // Inspect the error server-side only — never forwarded to the client.
    let brevoCode = "";
    try {
      const errorBody = (await brevoRes.json()) as { code?: unknown };
      if (typeof errorBody?.code === "string") brevoCode = errorBody.code;
    } catch {
      /* non-JSON error body — ignore */
    }

    // Duplicate / already-known contact → neutral success (no enumeration).
    if (brevoRes.status === 400 && /duplicate|already|exist/i.test(brevoCode)) {
      return success();
    }

    if (brevoRes.status === 429) return rateLimited();

    console.error(
      `[newsletter] Brevo request failed (status=${brevoRes.status}, code=${brevoCode || "unknown"}).`,
    );
    return subscriptionFailed(502);
  } catch (error) {
    const reason =
      error instanceof Error && error.name === "AbortError"
        ? "timeout"
        : "network_error";
    console.error(`[newsletter] Brevo request error (${reason}).`);
    return subscriptionFailed(502);
  } finally {
    clearTimeout(timeout);
  }
}
