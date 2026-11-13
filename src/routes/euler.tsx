import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { PageHeader } from "@/components/sections";

// Página em branco por enquanto (fora do índice do Google até ter conteúdo).
export const Route = createFileRoute("/euler")({
  head: () => {
    const h = pageHead("/euler");
    return { ...h, meta: [...h.meta, { name: "robots", content: "noindex" }] };
  },
  component: () => <PageHeader h1="Euler" lead="" />,
});
