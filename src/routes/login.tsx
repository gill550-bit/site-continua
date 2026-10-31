import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { content, pageHead } from "@/content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { oauthReturnPath } from "@/lib/oauth-return-path";
import "@lovable.dev/cloud-auth-js/styles.css";

export const Route = createFileRoute("/login")({
  head: () => pageHead("/login"),
  validateSearch: (search: Record<string, unknown>) => ({ next: oauthReturnPath(search["next"]) }),
  component: Login,
});

function Login() {
  const c = content.integrations;
  const { next } = Route.useSearch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signup, setSignup] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active && data.session) window.location.replace(next);
    });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session) window.location.replace(next);
    });
    return () => { active = false; data.subscription.unsubscribe(); };
  }, [next]);

  async function submit() {
    setBusy(true); setMessage("");
    try {
      const result = signup
        ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: new URL(next, window.location.origin).href } })
        : await supabase.auth.signInWithPassword({ email, password });
      if (result.error) throw result.error;
      if (result.data.session) window.location.assign(next);
      else setMessage(c.sent);
    } catch { setMessage(c.failure); } finally { setBusy(false); }
  }
  async function social(provider: "google" | "lovable") {
    setBusy(true); setMessage("");
    try {
      const callback = new URL("/login", window.location.origin);
      callback.searchParams.set("next", next);
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: callback.href });
      if (result.error) throw result.error;
      if (!result.redirected) window.location.assign(next);
    } catch { setMessage(c.failure); } finally { setBusy(false); }
  }
  async function forgot() {
    setBusy(true); setMessage("");
    try {
      const callback = new URL("/reset-password", window.location.origin);
      callback.searchParams.set("next", next);
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: callback.href });
      if (error) throw error;
      setMessage(c.sent);
    } catch { setMessage(c.failure); } finally { setBusy(false); }
  }
  return <section className="section"><div className="mx-auto max-w-md space-y-6 px-6">
    <h1 className="text-3xl">{c.login}</h1>
    <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); void submit(); }}>
      <label className="block space-y-2"><span>{c.email}</span><Input type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <label className="block space-y-2"><span>{c.password}</span><Input type="password" required autoComplete={signup ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} /></label>
      <Button className="w-full" disabled={busy}>{signup ? c.signUp : c.signIn}</Button>
    </form>
    <div className="flex flex-col gap-3">
      <Button variant="outline" disabled={busy} onClick={() => void social("google")}>{c.google}</Button>
      <Button className="lovable-auth-button" disabled={busy} onClick={() => void social("lovable")}>{c.lovable}</Button>
      <Button variant="ghost" disabled={busy} onClick={() => { setSignup(!signup); setMessage(""); }}>{signup ? c.signIn : c.signUp}</Button>
      {!signup && <Button variant="ghost" disabled={busy || !email} onClick={() => void forgot()}>{c.forgot}</Button>}
    </div>
    {message && <p role="status" className="text-muted-foreground">{message}</p>}
  </div></section>;
}