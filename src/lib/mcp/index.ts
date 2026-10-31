import { auth, defineMcp } from "@lovable.dev/mcp-js";
import summary from "./tools/site-summary";
import faq from "./tools/faqs";
import pages from "./tools/pages";
import listTexts from "./tools/list-site-texts";
import updateText from "./tools/update-site-text";
import resetText from "./tools/reset-site-text";
export default defineMcp({
  name: "site-continua", title: "Site Continua", version: "1.1.0",
  instructions: "Consulte e edite os textos do site da CONTÍNUA. Use list_site_texts para achar o caminho de um texto e update_site_text para trocá-lo (só administradores; muda o site na hora). Nunca prometa 'mais barato', 'garantia' ou 'laudo'. Preços, contatos e configurações não são editáveis por aqui.",
  auth: auth.oauth.issuer({ issuer: "https://ktxzsxfnmprmzluxypaj.supabase.co/auth/v1", acceptedAudiences: "authenticated", requireOAuthClientClaim: true }),
  tools: [summary, faq, pages, listTexts, updateText, resetText],
});
