import { auth, defineMcp } from "@lovable.dev/mcp-js";
import summary from "./tools/site-summary";
import faq from "./tools/faqs";
import pages from "./tools/pages";
export default defineMcp({
  name: "site-continua", title: "Site Continua", version: "1.0.0",
  instructions: "Consulte a apresentação, serviços, páginas e perguntas frequentes da CONTÍNUA. Somente leitura; não envia pedidos, não acessa a área externa do cliente e não apresenta preços ocultos.",
  auth: auth.oauth.issuer({ issuer: "https://ktxzsxfnmprmzluxypaj.supabase.co/auth/v1", acceptedAudiences: "authenticated", requireOAuthClientClaim: true }),
  tools: [summary, faq, pages],
});