import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { SolucaoPagina } from "@/components/solucao-page";

export const Route = createFileRoute("/projetos")({
  head: () => pageHead("/projetos"),
  component: () => <SolucaoPagina chave="projetos" />,
});
