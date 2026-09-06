import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Dashboard from "../workspace";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
export default async function Page() {
  const cookie = (await cookies()).get("gacks_session");
  if (!cookie) redirect("/login");
  let result: Response;
  try {
    result = await fetch(
      `${process.env.BACKEND_URL || "http://127.0.0.1:8080"}/auth/session`,
      {
        headers: { Cookie: `gacks_session=${cookie.value}` },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      },
    );
  } catch {
    return (
      <main className="grid min-h-svh place-items-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Backend unavailable</CardTitle>
            <CardDescription>
              Start the Go API, then reload this page.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <a href="/dashboard/analytics">Try again</a>
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }
  if (result.status === 401) redirect("/login");
  if (!result.ok) throw Error("Session verification unavailable");
  return <Dashboard />;
}
