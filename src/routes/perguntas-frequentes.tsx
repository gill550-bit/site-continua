import { createFileRoute } from "@tanstack/react-router";
import { content, faqJsonLd, pageHead } from "@/content";
import { CtaFinal, PageHeader, SafetyNotice, Section } from "@/components/sections";
import { FaqList } from "@/components/faq-list";

export const Route = createFileRoute("/perguntas-frequentes")({
  head: () => pageHead("/perguntas-frequentes", [faqJsonLd()]),
  component: Page,
});

function Page() {
  const f = content.faqPagina;
  return (
    <>
      <PageHeader h1={f.h1} lead={f.lead} />
      <Section>
        <h2 className="sr-only">{f.listaTitle}</h2>
        <FaqList items={content.faq} />
        <div className="notice-wrap">
          <SafetyNotice />
        </div>
      </Section>
      <CtaFinal />
    </>
  );
}
