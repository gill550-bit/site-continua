import { createClient } from "@supabase/supabase-js";
import type { ToolContext } from "@lovable.dev/mcp-js";
import { ToolError } from "@lovable.dev/mcp-js";
import { applySiteTexts } from "@/lib/site-text";

function env(name: string): string | undefined {
  const runtime = globalThis as typeof globalThis & { process?: { env?: Record<string, string | undefined> } };
  return runtime.process?.env?.[name]?.trim() || undefined;
}

/** Cliente do banco agindo como o usuário conectado (RLS vale). */
export function supabaseForUser(ctx: ToolContext) {
  const token = ctx.getToken();
  if (!token) throw new ToolError("Conexão sem login válido.");
  const url = env("SUPABASE_URL");
  const key = env("SUPABASE_PUBLISHABLE_KEY");
  if (!url || !key) throw new ToolError("Servidor sem configuração do banco.");
  return createClient(url, key, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** Carrega as edições salvas para que as consultas mostrem o texto atual. */
export async function loadSiteTexts(ctx: ToolContext) {
  const { data, error } = await supabaseForUser(ctx).from("site_text_overrides").select("path, value");
  if (error) throw new ToolError("Não foi possível ler os textos do site.");
  applySiteTexts(data ?? []);
  return data ?? [];
}

/** Só administradores podem editar. */
export async function requireAdmin(ctx: ToolContext) {
  const userId = ctx.getUserId();
  if (!userId) throw new ToolError("Conexão sem login válido.");
  const { data, error } = await supabaseForUser(ctx).rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error) throw new ToolError("Não foi possível verificar sua permissão.");
  if (data !== true) throw new ToolError("Sua conta não tem permissão para editar o site.");
}
