"use client";
import { useState } from "react";
import { AlertCircle, ArrowRight, Loader2 } from "lucide-react";
import { GacksLogo } from "@/components/gacks-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
export function LoginForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <main className="grid min-h-svh md:grid-cols-2">
      <div
        aria-hidden="true"
        className="hidden bg-[#1b46f4] bg-[url('/cta-logo-art.png')] bg-[length:auto_145%] bg-center bg-no-repeat md:block"
      />
      <section className="grid place-items-center bg-card px-8 py-12">
        <form
          aria-label="Sign in"
          className="w-full max-w-sm space-y-6"
          onSubmit={async (event) => {
            event.preventDefault();
            setBusy(true);
            setError("");
            const form = new FormData(event.currentTarget);
            try {
              const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  email: form.get("email"),
                  password: form.get("password"),
                }),
              });
              if (!response.ok) throw Error((await response.json()).error);
              window.location.assign("/dashboard/analytics");
            } catch (error) {
              setError(
                error instanceof Error ? error.message : "Unable to sign in",
              );
              setBusy(false);
            }
          }}
        >
          <a href="/" aria-label="GACKS home" className="mb-6 inline-flex">
            <GacksLogo />
          </a>
          <div className="space-y-2">
            <Label htmlFor="email">Email or username</Label>
            <Input
              id="email"
              name="email"
              autoComplete="username"
              placeholder="you@gacksconsulting.com"
              required
              disabled={busy}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              disabled={busy}
            />
          </div>
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="size-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <Button className="w-full justify-between" size="lg" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"}
            {busy ? <Loader2 className="animate-spin" /> : <ArrowRight />}
          </Button>
        </form>
      </section>
    </main>
  );
}
