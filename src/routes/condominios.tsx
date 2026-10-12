import { createFileRoute } from "@tanstack/react-router";
import { content, pageHead } from "@/content";
import { CardGrid, CtaFinal, PageHeader, Section, SectionHead } from "@/components/sections";

export const Route = createFileRoute("/condominios")({
  head: () => pageHead("/condominios"),
  component: Page,
});

function Page() {
  const c = content.condominios;
  return (
    <>
      <PageHeader h1={c.h1} lead={c.lead} />
      <Section>
        <SectionHead title={c.dores.title} />
        <ul className="card-grid cols-2">
          {c.dores.items.map((t) => (
            <li key={t} className="note-card">
              <p>{t}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="alt">
        <SectionHead title={c.blocosTitle} />
        <CardGrid items={c.blocos} cols={2} />
      </Section>
      <Section tone="dark">
        <SectionHead eyebrow={c.adm.eyebrow} title={c.adm.title} text={c.adm.text} />
      </Section>
      <CtaFinal />
    </>
  );
}
