import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { ProjetosPagina } from "@/components/projetos-page";

export const Route = createFileRoute("/projetos")({
  head: () => pageHead("/projetos"),
  component: ProjetosPagina,
});
