import { createFileRoute } from "@tanstack/react-router";
import { content, pageHead } from "@/content";
import { CardGrid, CtaFinal, PageHeader, Section, SectionHead } from "@/components/sections";

export const Route = createFileRoute("/empresas")({
  head: () => pageHead("/empresas"),
  component: Page,
});

function Page() {
  const c = content.empresas;
  return (
    <>
      <PageHeader h1={c.h1} lead={c.lead} />
      <Section>
        <SectionHead title={c.blocosTitle} />
        <CardGrid items={c.blocos} cols={2} />
      </Section>
      <Section tone="alt">
        <SectionHead title={c.segmentosTitle} text={c.segmentosLead} />
        <ul className="card-grid cols-3">
          {c.segmentos.map((s) => (
            <li key={s.title} className="note-card">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <CtaFinal />
    </>
  );
}
