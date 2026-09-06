import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
export async function DashboardAuthGuard({
  children,
  retryHref,
}: {
  children: React.ReactNode;
  retryHref: string;
}) {
  const session = (await cookies()).get("gacks_session");
  if (!session) redirect("/login");
  let response: Response;
  try {
    response = await fetch(
      `${process.env.BACKEND_URL || "http://127.0.0.1:8080"}/auth/session`,
      {
        headers: { Cookie: `gacks_session=${session.value}` },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      },
    );
  } catch {
    return (
      <main className="mx-auto max-w-lg p-6">
        <Alert>
          <AlertTitle>Backoffice unavailable</AlertTitle>
          <AlertDescription className="space-y-4">
            <p>Start the Go API and try again.</p>
            <Button asChild variant="outline">
              <a href={retryHref}>Try again</a>
            </Button>
          </AlertDescription>
        </Alert>
      </main>
    );
  }
  if (response.status === 401) redirect("/login");
  if (!response.ok) throw Error("Session verification unavailable");
  return children;
}
