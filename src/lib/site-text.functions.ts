import { createServerFn } from "@tanstack/react-start";

export type SiteTextOverride = { path: string; value: string };

/** Lê as edições de texto públicas (sem login). Falha aberta: sem edições, usa o padrão. */
export const getSiteTexts = createServerFn({ method: "GET" }).handler(async (): Promise<SiteTextOverride[]> => {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return [];
  try {
    const res = await fetch(`${url}/rest/v1/site_text_overrides?select=path,value`, { headers: { apikey: key } });
    if (!res.ok) return [];
    const rows: unknown = await res.json();
    if (!Array.isArray(rows)) return [];
    return rows
      .filter((r): r is SiteTextOverride => typeof r?.path === "string" && typeof r?.value === "string")
      .map(({ path, value }) => ({ path, value }));
  } catch {
    return [];
  }
});
