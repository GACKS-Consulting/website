"use client";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-lg p-6">
      <Alert variant="destructive">
        <AlertTitle>Analytics is unavailable</AlertTitle>
        <AlertDescription className="space-y-4">
          <p>Please try loading the workspace again.</p>
          <Button variant="outline" onClick={reset}>
            Try again
          </Button>
        </AlertDescription>
      </Alert>
    </main>
  );
}
