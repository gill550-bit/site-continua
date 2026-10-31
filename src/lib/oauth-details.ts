type OAuthDetails = { redirect_url?: unknown; redirect_to?: unknown; redirect_uri?: unknown; client?: unknown; name?: unknown; scopes?: unknown; scope?: unknown };
export function record(value: unknown): OAuthDetails {
  return typeof value === "object" && value !== null ? value as OAuthDetails : {};
}
export function oauthRedirect(value: unknown): string | null {
  const data = record(value);
  const target = data.redirect_url ?? data.redirect_to;
  if (typeof target !== "string") return null;
  try { return new URL(target).protocol === "https:" ? target : null; } catch { return null; }
}