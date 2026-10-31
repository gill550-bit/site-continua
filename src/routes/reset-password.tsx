import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { content, pageHead } from "@/content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { oauthReturnPath } from "@/lib/oauth-return-path";
export const Route = createFileRoute("/reset-password")({
  head: () => pageHead("/reset-password"),
  validateSearch: (search: Record<string, unknown>) => ({ next: oauthReturnPath(search["next"]) }),
  component: Reset,
});
function Reset() {
  const c = content.integrations;
  const { next } = Route.useSearch();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  async function save() {
    setBusy(true); setMessage("");
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setDone(true); setMessage(c.saved);
    } catch { setMessage(c.failure); } finally { setBusy(false); }
  }
  return <section className="section"><div className="mx-auto max-w-md space-y-6 px-6">
    <h1 className="text-3xl">{c.reset}</h1>
    <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); void save(); }}>
      <label className="block space-y-2"><span>{c.password}</span><Input type="password" autoComplete="new-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
      <Button disabled={busy || done}>{c.save}</Button>
    </form>
    {message && <p role="status">{message}</p>}
    {done && <Button asChild><Link to="/login" search={{ next }}>{c.signIn}</Link></Button>}
  </div></section>;
}