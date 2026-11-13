import { createFileRoute } from "@tanstack/react-router";
import { DOMINIO, content, isPlaceholder, siteUrl } from "@/content";

/** Sitemap gerado a partir do `content.ts`. Só existe depois que o DOMINIO for configurado. */
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        if (isPlaceholder(DOMINIO))
          return new Response("Sitemap indisponível: configure DOMINIO em src/content.ts.", {
            status: 404,
          });
        const fora = ["/euler", "/login", "/reset-password", "/.lovable/oauth/consent"]; // fora do índice (robots/noindex)
        const paths = ["/", ...Object.keys(content.pages).filter((p) => !fora.includes(p))];
        const urls = paths
          .map((p) => `  <url><loc>${siteUrl(p)}</loc></url>`)
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
        return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
