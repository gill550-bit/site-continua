import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { SolucaoPagina } from "@/components/solucao-page";

export const Route = createFileRoute("/novas-implantacoes")({
  head: () => pageHead("/novas-implantacoes"),
  component: () => <SolucaoPagina chave="novasImplantacoes" />,
});
