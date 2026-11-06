import { NextResponse } from "next/server";

/**
 * Proxies contact form submissions to the Google Apps Script web app
 * (see /apps-script/Code.gs) so the shared secret never reaches the browser.
 */

const SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL;
const SCRIPT_SECRET = process.env.GOOGLE_SCRIPT_SECRET;

type Payload = {
  fullName?: string;
  email?: string;
  countryCode?: string;
  phone?: string;
  service?: string;
  budget?: string;
  billingPreference?: string;
  timeframe?: string;
  message?: string;
  source?: string;
  company?: string; // honeypot
};

export async function POST(request: Request) {
  if (!SCRIPT_URL) {
    console.error("GOOGLE_SCRIPT_URL is not set");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 500 });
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

  const fullName = body.fullName?.trim() ?? "";
  const email = body.email?.trim().toLowerCase() ?? "";
  const phone = body.phone?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const service = body.service?.trim() ?? "";
  const budget = body.budget?.trim() ?? "";
  const billingPreference = body.billingPreference?.trim() ?? "";
  const timeframe = body.timeframe?.trim() ?? "";

  const fields: string[] = [];
  if (!fullName) fields.push("fullName");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) fields.push("email");
  if (!email && !phone) fields.push("contact");
  if (fields.length) {
    return NextResponse.json({ ok: false, error: "validation_failed", fields }, { status: 400 });
  }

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
        countryCode: body.countryCode?.trim() ?? "",
        phone,
        service,
        budget,
        billingPreference,
        timeframe,
        message,
        // Allow-listed so the sheet column stays clean.
        source: body.source === "start-project-dialog" || body.source === "contact-page" ? body.source : "website-contact",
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
      return NextResponse.json({ ok: false, error: "upstream_error" }, { status: 502 });
    }

    if (!result.ok) {
      console.error("Apps Script rejected the lead:", result);
      return NextResponse.json({ ok: false, error: result.error ?? "upstream_error" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to reach Apps Script:", error);
    return NextResponse.json({ ok: false, error: "upstream_unreachable" }, { status: 502 });
  }
}
