import { defineTool } from "@lovable.dev/mcp-js";
import { loadSiteTexts } from "../supabase";
import { publicSiteSummary } from "../public-content";
export default defineTool({
  name: "get_site_summary", title: "Conhecer a CONTÍNUA", description: "Consultar a apresentação e os serviços publicados no site da CONTÍNUA.",
  inputSchema: {}, annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async (_args, ctx) => (await loadSiteTexts(ctx), { content: [{ type: "text", text: JSON.stringify(publicSiteSummary()) }], structuredContent: { site: publicSiteSummary() } }),
});