import { NextRequest } from "next/server";

async function proxy(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  const route = path.join("/");
  if (
    !/^(auth\/(login|logout|session)|analytics|visitors\/[a-fA-F0-9-]+|crm\/records(?:\/[a-fA-F0-9-]+(?:\/(?:convert|activities))?)?|quotations(?:\/[a-fA-F0-9-]+(?:\/convert)?)?|invoices(?:\/[a-fA-F0-9-]+)?)$/.test(
      route,
    )
  )
    return new Response(null, { status: 404 });
  const origin = process.env.BACKOFFICE_ORIGIN || "http://localhost:3001";
  if (request.method === "POST" && request.headers.get("origin") !== origin)
    return new Response(null, { status: 403 });
  try {
    const body = request.method === "POST" ? await request.text() : undefined;
    if (body && Buffer.byteLength(body) > 32768)
      return new Response(null, { status: 413 });
    const upstream = await fetch(
      `${process.env.BACKEND_URL || "http://127.0.0.1:8080"}/${route}${request.nextUrl.search}`,
      {
        method: request.method,
        body,
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
        headers: {
          "Content-Type": "application/json",
          Cookie: request.headers.get("cookie") || "",
          Origin: origin,
        },
      },
    );
    const headers = new Headers({
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    });
    for (const cookie of upstream.headers.getSetCookie())
      headers.append("Set-Cookie", cookie);
    return new Response(await upstream.text(), {
      status: upstream.status,
      headers,
    });
  } catch {
    return Response.json(
      { error: "The backend is unavailable. Please try again." },
      { status: 503 },
    );
  }
}
export const GET = proxy;
export const POST = proxy;
