import { createFileRoute } from "@tanstack/react-router";
import { DOMINIO, isPlaceholder } from "@/content";

/** robots.txt: libera tudo e aponta o sitemap quando o DOMINIO estiver configurado. */
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () => {
        const sitemap = isPlaceholder(DOMINIO)
          ? ""
          : `\nSitemap: ${DOMINIO.replace(/\/$/, "")}/sitemap.xml\n`;
        const bloqueios = "Disallow: /login\nDisallow: /reset-password\nDisallow: /.lovable/\n";
        return new Response(`User-agent: *\nAllow: /\n${bloqueios}${sitemap}`, {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      },
    },
  },
});
