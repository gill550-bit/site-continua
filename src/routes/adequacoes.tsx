import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { SolucaoPagina } from "@/components/solucao-page";

export const Route = createFileRoute("/adequacoes")({
  head: () => pageHead("/adequacoes"),
  component: () => <SolucaoPagina chave="adequacoes" />,
});
