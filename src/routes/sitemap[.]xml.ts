import { createFileRoute } from "@tanstack/react-router";
import { DOMINIO, content, isPlaceholder } from "@/content";

/** Sitemap gerado a partir do `content.ts`. Só existe depois que o DOMINIO for configurado. */
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        if (isPlaceholder(DOMINIO))
          return new Response("Sitemap indisponível: configure DOMINIO em src/content.ts.", {
            status: 404,
          });
        const base = DOMINIO.replace(/\/$/, "");
        const paths = ["/", ...Object.keys(content.pages)];
        const urls = paths
          .map((p) => `  <url><loc>${base}${p === "/" ? "" : p}</loc></url>`)
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
        return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
