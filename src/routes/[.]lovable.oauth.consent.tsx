import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { content, pageHead } from "@/content";
import { Button } from "@/components/ui/button";
import { oauthRedirect, record } from "@/lib/oauth-details";

export const Route = createFileRoute("/.lovable/oauth/consent")({
  ssr: false,
  head: () => pageHead("/.lovable/oauth/consent"),
  validateSearch: (search: Record<string, unknown>) => ({ authorization_id: typeof search["authorization_id"] === "string" ? search["authorization_id"] : "" }),
  beforeLoad: async ({ search, location }) => {
    if (!search.authorization_id) throw new Error(content.integrations.invalid);
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    if (!data.session) throw redirect({ to: "/login", search: { next: location.pathname + location.searchStr + location.hash } });
    return { accountEmail: data.session.user.email ?? "" };
  },
  loader: async ({ location }) => {
    const id = new URLSearchParams(location.searchStr).get("authorization_id");
    if (!id) throw new Error(content.integrations.invalid);
    const { data, error } = await supabase.auth.oauth.getAuthorizationDetails(id);
    if (error) throw error;
    const target = oauthRedirect(data);
    if (target && !record(data).client) throw redirect({ href: target });
    if (!record(data).client) throw new Error(content.integrations.invalid);
    return data;
  },
  pendingComponent: () => <section className="section" aria-busy="true"><div className="section-inner">{content.integrations.connect}…</div></section>,
  errorComponent: ({ reset }) => <section className="section"><div className="mx-auto max-w-lg space-y-6 px-6"><h1 className="text-3xl">{content.integrations.connect}</h1><p role="alert">{content.integrations.invalid}</p><Button onClick={reset}>{content.integrations.retry}</Button></div></section>,
  component: Consent,
});
function Consent() {
  const c = content.integrations;
  const details = record(Route.useLoaderData());
  const client = record(details.client);
  const name = typeof client.name === "string" ? client.name : c.client;
  const redirectUri = typeof details.redirect_uri === "string" ? details.redirect_uri : typeof client.redirect_uri === "string" ? client.redirect_uri : "";
  const rawScopes = details.scopes ?? details.scope;
  const scopes = typeof rawScopes === "string" ? rawScopes.split(/\s+/).filter(Boolean) : Array.isArray(rawScopes) ? rawScopes.filter((s): s is string => typeof s === "string") : [];
  const { accountEmail } = Route.useRouteContext();
  const { authorization_id } = Route.useSearch();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function decide(approve: boolean) {
    setBusy(true); setError("");
    try {
      const result = approve ? await supabase.auth.oauth.approveAuthorization(authorization_id) : await supabase.auth.oauth.denyAuthorization(authorization_id);
      if (result.error) throw result.error;
      const target = oauthRedirect(result.data);
      if (!target) throw new Error(c.failure);
      window.location.assign(target);
    } catch { setError(c.failure); setBusy(false); }
  }
  async function switchAccount() {
    setBusy(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      const login = new URL("/login", window.location.origin);
      login.searchParams.set("next", window.location.pathname + window.location.search);
      window.location.assign(login.href);
    } catch { setError(c.failure); setBusy(false); }
  }
  return <section className="section"><div className="mx-auto max-w-lg space-y-6 px-6 break-words">
    <h1 className="text-3xl">{c.connect} {name} {c.to}</h1>
    <p>{c.summary}</p>
    <div className="border-y py-4 space-y-3">
      <p><span className="text-muted-foreground">{c.account}: </span>{accountEmail}</p>
      {redirectUri && <p><span className="text-muted-foreground">{c.destination}: </span>{redirectUri}</p>}
      <ul className="space-y-2">{scopes.map((scope) => <li key={scope}>{scope === "email" ? c.shareEmail : scope === "openid" || scope === "profile" ? c.profile : `${c.extra} ${scope}`}</li>)}</ul>
    </div>
    <p className="text-muted-foreground">{c.boundary}</p>
    {error && <p role="alert">{error}</p>}
    <div className="flex flex-wrap gap-3"><Button disabled={busy} onClick={() => void decide(true)}>{c.approve}</Button><Button variant="outline" disabled={busy} onClick={() => void decide(false)}>{c.deny}</Button></div>
    <Button variant="ghost" disabled={busy} onClick={() => void switchAccount()}>{c.signOut}</Button>
  </div></section>;
}