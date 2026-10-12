import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { content, pageHead } from "@/content";
import { CardGrid, CtaFinal, PageHeader, Section } from "@/components/sections";

export const Route = createFileRoute("/compromissos")({
  head: () => pageHead("/compromissos"),
  component: Page,
});

function Page() {
  const c = content.compromissosPagina;
  return (
    <>
      <PageHeader h1={c.h1} lead={c.lead} />
      <Section>
        <h2 className="sr-only">{c.listaTitle}</h2>
        <CardGrid items={c.itens} cols={3} />
        <Link to="/privacidade" className="section-link">
          {c.privacidadeLink}
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </Section>
      <CtaFinal />
    </>
  );
}
