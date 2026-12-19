import { NextResponse } from "next/server";
import { validateDemoPayload } from "@/lib/form-validation";
import { sendDemoEmail } from "@/lib/mailer";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`demo:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const validation = validateDemoPayload(body);
  if (!validation.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: validation.error,
        fieldErrors: validation.fieldErrors,
      },
      { status: 400 }
    );
  }

  // Silently accept honeypot hits without sending email.
  if (validation.isSpam) {
    return NextResponse.json({ ok: true });
  }

  try {
    await sendDemoEmail(validation.data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/demo] Failed to send email:", err instanceof Error ? err.message : err);
    return NextResponse.json(
      { ok: false, error: "Failed to submit demo request. Please try again later." },
      { status: 500 }
    );
  }
}
