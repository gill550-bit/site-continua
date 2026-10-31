import { defineTool } from "@lovable.dev/mcp-js";
import { publicFaq } from "../public-content";
export default defineTool({
  name: "get_faq", title: "Consultar perguntas frequentes", description: "Ler as perguntas e respostas públicas sobre manutenção e check-up.",
  inputSchema: {}, annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({ content: [{ type: "text", text: publicFaq().map(({ question, answer }) => `${question}\n${answer}`).join("\n\n") }], structuredContent: { questions: publicFaq() } }),
});