import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { validateTextEdit } from "@/lib/site-text";
import { requireAdmin, supabaseForUser } from "../supabase";

export default defineTool({
  name: "update_site_text",
  title: "Alterar texto do site",
  description: "Trocar um texto do site pelo caminho (veja list_site_texts). A mudança aparece no site na hora. Só administradores.",
  inputSchema: {
    path: z.string().min(1).max(200).describe("Caminho do texto, ex.: 'home.subtitle'."),
    text: z.string().min(1).max(5000).describe("Novo texto completo."),
  },
  annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  handler: async ({ path, text }, ctx) => {
    const problem = validateTextEdit(path, text);
    if (problem) throw new ToolError(problem);
    await requireAdmin(ctx);
    const { error } = await supabaseForUser(ctx)
      .from("site_text_overrides")
      .upsert({ path, value: text, updated_at: new Date().toISOString() });
    if (error) throw new ToolError("Não foi possível salvar o texto.");
    return { content: [{ type: "text", text: `Texto "${path}" atualizado.` }] };
  },
});
