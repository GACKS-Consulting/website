import { NextRequest } from "next/server";

async function proxy(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  const route = path.join("/");
  if (
    !/^(auth\/(login|logout|session|set-password)|notes(?:\/[a-fA-F0-9-]+(?:\/archive)?)?|dashboard|payments|finance(?:\/[a-fA-F0-9-]+(?:\/delete)?)?|budgets(?:\/[a-fA-F0-9-]+)?|projects(?:\/[a-fA-F0-9-]+)?|task-assignees|tasks(?:\/[a-fA-F0-9-]+)?|users(?:\/[a-fA-F0-9-]+(?:\/invite)?)?|analytics|visitors\/[a-fA-F0-9-]+|crm\/records(?:\/[a-fA-F0-9-]+(?:\/(?:convert|activities|related))?)?|quotations(?:\/[a-fA-F0-9-]+(?:\/convert)?)?|invoices(?:\/[a-fA-F0-9-]+(?:\/payments)?)?)$/.test(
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
    const backendUrl = process.env.BACKEND_URL || "http://127.0.0.1:8080";
    const path = `/${route}${request.nextUrl.search}`;
    const init = {
      method: request.method,
      body,
      cache: "no-store" as const,
      signal: AbortSignal.timeout(15000),
      headers: {
        "Content-Type": "application/json",
        Cookie: request.headers.get("cookie") || "",
        Origin: origin,
      },
    };
    // Never replay a mutation or downgrade credentials to HTTP after a failure.
    const upstream = await fetch(`${backendUrl}${path}`, init);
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
