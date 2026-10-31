export function record(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null ? value as Record<string, unknown> : {};
}
export function oauthRedirect(value: unknown): string | null {
  const data = record(value);
  const target = data.redirect_url ?? data.redirect_to;
  if (typeof target !== "string") return null;
  try { return new URL(target).protocol === "https:" ? target : null; } catch { return null; }
}