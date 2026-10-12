import { createFileRoute } from "@tanstack/react-router";
import { content, pageHead } from "@/content";
import {
  CardGrid,
  CtaFinal,
  LaudoNotice,
  PageHeader,
  Section,
  SectionHead,
} from "@/components/sections";
import { PainelMock, RelatorioMock } from "@/components/mockups";

export const Route = createFileRoute("/check-up")({
  head: () => pageHead("/check-up"),
  component: Page,
});

function Page() {
  const c = content.checkup;
  return (
    <>
      <PageHeader h1={c.h1} lead={c.lead}>
        <div className="notice-wrap">
          <LaudoNotice />
        </div>
      </PageHeader>
      <Section>
        <SectionHead title={c.avaliaTitle} />
        <CardGrid items={c.avalia} cols={4} />
      </Section>
      <Section tone="alt">
        <SectionHead title={c.classificacaoTitle} />
        <ul className="card-grid cols-3">
          {c.classificacao.map((k) => (
            <li key={k.nome} className="note-card">
              <p style={{ marginBottom: 12 }}>
                <span className={`pill pill-${k.tom}`}>{k.nome}</span>
              </p>
              <p>{k.texto}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <div className="split">
          <div>
            <SectionHead title={c.relatorioTitle} text={c.relatorioLead} />
          </div>
          <RelatorioMock />
        </div>
      </Section>
      <Section tone="alt">
        <SectionHead title={c.painelTitle} text={c.painelLead} />
        <div className="home-mock">
          <PainelMock />
        </div>
      </Section>
      <CtaFinal />
    </>
  );
}
