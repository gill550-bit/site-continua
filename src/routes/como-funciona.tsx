import { createFileRoute } from "@tanstack/react-router";
import { content, pageHead } from "@/content";
import { ParaQuemE } from "@/components/para-quem-e";
import {
  CheckList,
  CtaFinal,
  PageHeader,
  Section,
  SectionHead,
  StepList,
} from "@/components/sections";

export const Route = createFileRoute("/como-funciona")({
  head: () => pageHead("/como-funciona"),
  component: Page,
});

function Page() {
  const c = content.comoFunciona;
  const p = c.passaporte;
  return (
    <>
      <PageHeader h1={c.h1} lead={c.lead} />
      <Section>
        <SectionHead title={c.paraQuem.title} text={c.paraQuem.lead} />
        <ParaQuemE />
      </Section>
      <Section tone="alt">
        <SectionHead title={c.rotinaTitle} />
        <StepList items={c.rotina} />
      </Section>
      <Section>
        <div className="split">
          <SectionHead title={p.title} text={p.text} />
          <CheckList items={p.itens} />
        </div>
      </Section>
      <Section>
        <SectionHead title={c.prioridadesTitle} />
        <div className="table-wrap">
          <table className="rtable">
            <thead>
              <tr>
                {c.prioridadesCols.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.prioridades.map((r) => (
                <tr key={r.nivel}>
                  <td data-label={c.prioridadesCols[0]}>
                    <strong>
                      {r.nivel} · {r.nome}
                    </strong>
                  </td>
                  <td data-label={c.prioridadesCols[1]}>{r.quando}</td>
                  <td data-label={c.prioridadesCols[2]}>{r.ex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="prose-note">{c.prioridadesNota}</p>
      </Section>
      <Section tone="alt">
        <SectionHead title={c.foraEscopo.title} text={c.foraEscopo.text} />
      </Section>
      <CtaFinal />
    </>
  );
}
