import { NextResponse } from "next/server";

/**
 * Receives the contact form and submits it to a HubSpot form
 * (Forms API v3). Set HUBSPOT_PORTAL_ID and HUBSPOT_FORM_GUID.
 * The HubSpot form should contain: firstname, lastname, email, company, phone, message.
 */
const str = (v: unknown, max = 5000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/*
 * Spam protection, in layers:
 * 1. a honeypot field people never see (bots fill it),
 * 2. a minimum time on the form (bots submit instantly),
 * 3. a per-IP rate limit (best effort: per server instance),
 * 4. a same-origin check, so other sites cannot post here.
 * Bots caught by 1–2 get a normal-looking success, so they learn nothing.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (str(body.website) || Number(body.elapsed) < 3000) {
    return NextResponse.json({ ok: true });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const d = {
    firstname: str(body.firstname, 100),
    lastname: str(body.lastname, 100),
    email: str(body.email, 200),
    company: str(body.company, 200),
    phone: str(body.phone, 50),
    service: str(body.service, 100),
    message: str(body.message),
    topic: str(body.topic, 40),
  };
  // A guide or recording request may come without a message; a project brief may not.
  const needsMessage = !d.topic;
  if (!d.firstname || !d.lastname || !d.company || (needsMessage && !d.message) || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email) || body.consent !== "yes") {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 422 });
  }

  const portal = process.env.HUBSPOT_PORTAL_ID;
  const form = process.env.HUBSPOT_FORM_GUID;
  if (!portal || !form) {
    console.error("[contact] HUBSPOT_PORTAL_ID / HUBSPOT_FORM_GUID not set");
    return NextResponse.json({ error: "Form not configured" }, { status: 503 });
  }

  const hutk = req.headers.get("cookie")?.match(/hubspotutk=([^;]+)/)?.[1];
  const payload = {
    fields: [
      { name: "firstname", value: d.firstname },
      { name: "lastname", value: d.lastname },
      { name: "email", value: d.email },
      { name: "company", value: d.company },
      ...(d.phone ? [{ name: "phone", value: d.phone }] : []),
      { name: "message", value: `[${d.service}]${d.topic ? ` [request: ${d.topic}]` : ""} ${d.message}`.trim() },
    ],
    context: {
      pageUri: str(body.pageUri, 500),
      pageName: str(body.pageName, 200),
      ...(hutk ? { hutk } : {}),
    },
    legalConsentOptions: {
      consent: {
        consentToProcess: true,
        text: "I agree to Talos storing my details to respond to this enquiry.",
      },
    },
  };

  const res = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${portal}/${form}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    console.error("[contact] HubSpot error", res.status, await res.text());
    return NextResponse.json({ error: "Submission failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
