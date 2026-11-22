import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { ObrasPagina } from "@/components/obras-page";

export const Route = createFileRoute("/novas-implantacoes")({
  head: () => pageHead("/novas-implantacoes"),
  component: ObrasPagina,
});
