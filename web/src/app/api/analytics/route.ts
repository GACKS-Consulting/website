import { NextRequest } from "next/server";
export async function POST(request: NextRequest) {
  const backend = process.env.ANALYTICS_BACKEND_URL,
    key = process.env.ANALYTICS_INGEST_KEY;
  if (!backend || !key) return new Response(null, { status: 503 });
  const origin = process.env.ANALYTICS_SITE_ORIGIN || request.nextUrl.origin;
  if (request.headers.get("origin") !== origin)
    return new Response(null, { status: 403 });
  if (
    /bot|crawl|spider|headless|lighthouse/i.test(
      request.headers.get("user-agent") || "",
    )
  )
    return new Response(null, { status: 202 });
  try {
    // Stream with a hard cap, including requests without Content-Length.
    const reader = request.body?.getReader();
    if (!reader) return new Response(null, { status: 400 });
    let text = "",
      size = 0;
    const decoder = new TextDecoder();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 32768) {
        await reader.cancel();
        return new Response(null, { status: 413 });
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    const body = JSON.parse(text);
    if (
      !Array.isArray(body.events) ||
      body.events.length > 40 ||
      !body.events.length
    )
      return new Response(null, { status: 400 });
    // Only trust these headers when the deployment proxy overwrites them.
    const geo = process.env.ANALYTICS_COUNTRY_HEADER;
    const country = geo ? (request.headers.get(geo) || "").toUpperCase() : "";
    body.events = body.events.map((e: Record<string, unknown>) => ({
      ...e,
      country: /^[A-Z]{2}$/.test(country) ? country : "",
    }));
    const r = await fetch(`${backend}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Ingest-Key": key },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5000),
    });
    return new Response(null, { status: r.status });
  } catch {
    return new Response(null, { status: 503 });
  }
}
