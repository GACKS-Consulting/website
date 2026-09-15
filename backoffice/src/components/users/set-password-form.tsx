"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { GacksLogo } from "@/components/gacks-logo";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SetPasswordForm() {
  const [token,setToken]=useState(""); const [ready,setReady]=useState(false);
  const [error,setError]=useState(""); const [busy,setBusy]=useState(false); const [done,setDone]=useState(false);
  useEffect(()=>{ setToken(new URLSearchParams(window.location.hash.slice(1)).get("token") || ""); setReady(true); },[]);
  return <main className="grid min-h-svh md:grid-cols-2"><div aria-hidden="true" className="hidden bg-[#1b46f4] bg-[url('/cta-logo-art.png')] bg-[length:auto_145%] bg-center bg-no-repeat md:block" /><section className="grid place-items-center bg-card px-8 py-12"><div className="w-full max-w-sm space-y-6"><GacksLogo /><div><h1 className="text-2xl font-semibold">{done ? "You’re ready to sign in" : "Set your password"}</h1><p className="mt-2 text-sm text-muted-foreground">{done ? "Your password has been saved." : "Choose a password to access the GACKS backoffice."}</p></div>
    {done ? <Button asChild className="w-full"><Link href="/login">Go to sign in</Link></Button> : ready && !/^[a-f0-9]{64}$/.test(token) ? <Alert variant="destructive"><AlertDescription>This invitation link is missing or invalid. Ask an administrator to send a new invitation.</AlertDescription></Alert> : <form className="space-y-5" onSubmit={async e=>{
      e.preventDefault(); setError(""); const data=new FormData(e.currentTarget); const password=String(data.get("password"));
      if(password!==data.get("confirm")){setError("Passwords do not match.");return;}
      if(new TextEncoder().encode(password).length>72){setError("Password must be no more than 72 bytes.");return;}
      setBusy(true); try { const response=await fetch("/api/auth/set-password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token,password})}); const result=await response.json().catch(()=>({})); if(!response.ok) throw Error(result.error || "Could not set your password. Try again."); window.history.replaceState(null,"","/set-password"); setToken(""); setDone(true); } catch(e){setError(e instanceof Error ? e.message : "Could not set your password.");} finally{setBusy(false);}
    }}><div className="space-y-2"><Label htmlFor="new-password">New password</Label><Input id="new-password" name="password" type="password" autoComplete="new-password" required minLength={12} maxLength={72} disabled={busy || !ready} /><p className="text-xs text-muted-foreground">Use at least 12 characters.</p></div><div className="space-y-2"><Label htmlFor="confirm-password">Confirm password</Label><Input id="confirm-password" name="confirm" type="password" autoComplete="new-password" required minLength={12} maxLength={72} disabled={busy || !ready} /></div>{error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}<Button className="w-full" disabled={busy || !ready}>{busy ? "Saving…" : "Set password"}</Button></form>}
  </div></section></main>;
}
