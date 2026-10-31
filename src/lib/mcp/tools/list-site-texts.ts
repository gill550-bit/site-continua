import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { editableDefaults } from "@/lib/site-text";
import { loadSiteTexts } from "../supabase";

export default defineTool({
  name: "list_site_texts",
  title: "Listar textos do site",
  description: "Listar os textos editáveis do site (caminho, texto atual e se já foi editado). Filtre por início do caminho, ex.: 'home', 'condominios', 'faq'.",
  inputSchema: {
    prefix: z.string().max(200).optional().describe("Início do caminho, ex.: 'home.hero' ou 'faq'. Vazio lista tudo."),
    search: z.string().max(200).optional().describe("Trecho do texto atual para procurar."),
    offset: z.number().int().min(0).optional().describe("Pular os primeiros N resultados."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ prefix, search, offset = 0 }, ctx) => {
    const edits = new Map((await loadSiteTexts(ctx)).map((o) => [o.path, o.value]));
    const term = search?.toLowerCase();
    const all = [...editableDefaults()]
      .map(([path, original]) => ({ path, text: edits.get(path) ?? original, edited: edits.has(path) }))
      .filter((t) => (!prefix || t.path.startsWith(prefix)) && (!term || t.text.toLowerCase().includes(term)));
    const page = all.slice(offset, offset + 150);
    const more = all.length > offset + page.length ? `\n… mais ${all.length - offset - page.length}; use offset=${offset + page.length}.` : "";
    return {
      content: [{ type: "text", text: page.map((t) => `${t.path}${t.edited ? " (editado)" : ""}: ${t.text}`).join("\n") + more || "Nenhum texto encontrado." }],
      structuredContent: { total: all.length, texts: page },
    };
  },
});
