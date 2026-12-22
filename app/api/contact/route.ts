import { type ContactResponse, subjectFor, validateContact } from "@/lib/contact";
import { createRateLimiter } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 20_000;
const checkRate = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

function reply(body: ContactResponse, status: number, headers?: HeadersInit): Response {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request): Promise<Response> {
  if (!isSameOrigin(request)) return reply({ ok: false, code: "bad_request" }, 403);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rate = checkRate(ip);
  if (!rate.allowed) {
    return reply({ ok: false, code: "rate_limited" }, 429, { "Retry-After": String(rate.retryAfterSeconds) });
  }

  const raw = await request.text();
  if (Buffer.byteLength(raw) > MAX_BODY_BYTES) return reply({ ok: false, code: "bad_request" }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply({ ok: false, code: "bad_request" }, 400);
  }

  // Hidden field that people never see. Answer as if it worked, so bots learn nothing.
  if (typeof body === "object" && body !== null && "website" in body && body.website) {
    return reply({ ok: true }, 200);
  }

  const result = validateContact(body);
  if (!result.success) return reply({ ok: false, code: "invalid", fields: result.fields }, 422);

  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) {
    return reply({ ok: false, code: "not_configured" }, 503);
  }

  const { name, email, message } = result.data;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: CONTACT_TO,
        reply_to: email,
        subject: subjectFor(result.data),
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Contact delivery failed", response.status);
      return reply({ ok: false, code: "delivery_failed" }, 502);
    }
  } catch (error) {
    console.error("Contact delivery failed", error instanceof Error ? error.name : "unknown");
    return reply({ ok: false, code: "delivery_failed" }, 502);
  }

  return reply({ ok: true }, 200);
}
