import { defineTool } from "@lovable.dev/mcp-js";
import { loadSiteTexts } from "../supabase";
import { publicPages } from "../public-content";
export default defineTool({
  name: "list_site_pages", title: "Consultar páginas do site", description: "Listar endereços, títulos e descrições das páginas públicas da CONTÍNUA.",
  inputSchema: {}, annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async (_args, ctx) => (await loadSiteTexts(ctx), { content: [{ type: "text", text: publicPages().map(({ path, title, description }) => `${path}: ${title} — ${description}`).join("\n") }], structuredContent: { pages: publicPages() } }),
});