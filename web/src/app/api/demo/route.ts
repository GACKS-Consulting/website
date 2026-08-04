import { NextResponse } from "next/server";

/**
 * "Book a 15-minute demo" submissions → the same Google Apps Script web app
 * that backs the contact form (see /apps-script/Code.gs), so demo requests land
 * in the one Leads sheet the team already works out of.
 *
 * The sheet's columns are fixed, so the demo-only answers (website, focus,
 * preferred slot) are folded into the Message column rather than silently
 * dropped. `source` distinguishes them from contact-form leads.
 *
 * The shared secret stays server-side — the browser only ever talks to us.
 */

const SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL;
const SCRIPT_SECRET = process.env.GOOGLE_SCRIPT_SECRET;

type Payload = {
  fullName?: string;
  email?: string;
  countryCode?: string;
  phone?: string;
  website?: string;
  focus?: string;
  preferredTime?: string;
  notes?: string;
  /** Which article the request came from — becomes the Message headline. */
  topic?: string;
  source?: string;
  company?: string; // honeypot
};

// Anything longer is either a mistake or an abuse attempt; the sheet cell is
// the thing we're protecting.
const MAX_FIELD = 800;

function clean(value: string | undefined) {
  return (value ?? "").trim().slice(0, MAX_FIELD);
}

export async function POST(request: Request) {
  if (!SCRIPT_URL) {
    console.error("GOOGLE_SCRIPT_URL is not set");
    return NextResponse.json(
      { ok: false, error: "not_configured" },
      { status: 500 },
    );
  }

  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot — pretend it worked, store nothing.
  if (body.company?.trim()) {
    return NextResponse.json({ ok: true });
  }

  const fullName = clean(body.fullName);
  const email = clean(body.email).toLowerCase();

  const fields: string[] = [];
  if (!fullName) fields.push("fullName");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) fields.push("email");
  if (fields.length) {
    return NextResponse.json(
      { ok: false, error: "validation_failed", fields },
      { status: 400 },
    );
  }

  const message = [
    `15-minute demo request — ${clean(body.topic) || "website enquiry"}`,
    `Website: ${clean(body.website) || "—"}`,
    `Main focus: ${clean(body.focus) || "—"}`,
    `Preferred slot: ${clean(body.preferredTime) || "—"}`,
    clean(body.notes) ? `Notes: ${clean(body.notes)}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const headers = request.headers;

  try {
    const response = await fetch(SCRIPT_URL, {
      method: "POST",
      // text/plain keeps Apps Script happy and avoids a CORS preflight.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        token: SCRIPT_SECRET,
        fullName,
        email,
        countryCode: clean(body.countryCode),
        phone: clean(body.phone),
        message,
        source: clean(body.source) || "blog-demo",
        pageUrl: headers.get("referer") ?? "",
        referrer: headers.get("referer") ?? "",
        userAgent: headers.get("user-agent") ?? "",
      }),
      redirect: "follow",
    });

    const text = await response.text();
    let result: { ok?: boolean; error?: string };
    try {
      result = JSON.parse(text);
    } catch {
      console.error("Unexpected Apps Script response:", text.slice(0, 500));
      return NextResponse.json(
        { ok: false, error: "upstream_error" },
        { status: 502 },
      );
    }

    if (!result.ok) {
      console.error("Apps Script rejected the demo request:", result);
      return NextResponse.json(
        { ok: false, error: result.error ?? "upstream_error" },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to reach Apps Script:", error);
    return NextResponse.json(
      { ok: false, error: "upstream_unreachable" },
      { status: 502 },
    );
  }
}
