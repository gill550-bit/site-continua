import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { editableDefaults } from "@/lib/site-text";
import { requireAdmin, supabaseForUser } from "../supabase";

export default defineTool({
  name: "reset_site_text",
  title: "Voltar texto ao original",
  description: "Desfazer a edição de um texto e voltar ao texto original do site. Só administradores.",
  inputSchema: { path: z.string().min(1).max(200).describe("Caminho do texto, ex.: 'home.subtitle'.") },
  annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ path }, ctx) => {
    if (!editableDefaults().has(path)) throw new ToolError("Texto não encontrado. Use list_site_texts para ver os caminhos válidos.");
    await requireAdmin(ctx);
    const { error } = await supabaseForUser(ctx).from("site_text_overrides").delete().eq("path", path);
    if (error) throw new ToolError("Não foi possível desfazer a edição.");
    return { content: [{ type: "text", text: `Texto "${path}" voltou ao original.` }] };
  },
});
