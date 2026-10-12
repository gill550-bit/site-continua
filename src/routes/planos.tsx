import { createFileRoute } from "@tanstack/react-router";
import { content, MOSTRAR_ANCORA_PRECO, pageHead } from "@/content";
import { anchorRows } from "@/content";
import { CheckList, CtaFinal, PageHeader, Section, SectionHead } from "@/components/sections";
import { PlanCards } from "@/components/plan-cards";
import { Calculadora } from "@/components/calculadora";

export const Route = createFileRoute("/planos")({
  head: () => pageHead("/planos"),
  component: Page,
});

function Page() {
  const t = content.planosPagina;
  return (
    <>
      <PageHeader h1={t.h1} lead={t.lead} />
      <Section>
        <h2 className="sr-only">{t.cardsTitle}</h2>
        <PlanCards />
        <p className="prose-note">{t.rolloverNota}</p>
      </Section>
      <Section tone="alt">
        <div className="split">
          <div>
            <SectionHead title={t.inclusoTitle} />
            <CheckList items={t.incluso} />
          </div>
          <div>
            <SectionHead title={t.fora.title} />
            <ul className="card-grid" style={{ gap: 14 }}>
              {t.fora.itens.map((i) => (
                <li key={i.title} className="note-card">
                  <h3>{i.title}</h3>
                  <p>{i.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section>
        <Calculadora />
      </Section>
      {MOSTRAR_ANCORA_PRECO && (
        <Section tone="alt">
          <SectionHead title={t.ancora.title} text={t.ancora.texto} />
          <div className="table-wrap">
            <table className="rtable">
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Faixa de referência</th>
                </tr>
              </thead>
              <tbody>
                {anchorRows.map((r) => (
                  <tr key={r.item}>
                    <td data-label="Item">{r.item}</td>
                    <td data-label="Faixa de referência">{r.faixa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="prose-note">
            {t.ancora.nota} {t.ancora.premissa}
          </p>
          <p className="price-note">{t.ancora.mensagem}</p>
        </Section>
      )}
      <CtaFinal />
    </>
  );
}
