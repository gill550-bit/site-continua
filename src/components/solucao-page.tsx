import { content } from "@/content";
import { CheckList, CtaFinal, PageHeader, Section, SectionHead, StepList } from "@/components/sections";

type Chave = "adequacoes" | "novasImplantacoes" | "projetos";

/** Página de solução (Adequações, Novas implantações, Projetos): mesmo layout, textos no content.ts. */
export function SolucaoPagina({ chave }: { chave: Chave }) {
  const s = content.solucoes;
  const t = s[chave];
  return (
    <>
      <PageHeader h1={t.h1} lead={t.lead} />
      <Section>
        <SectionHead title={t.fazemosTitle} />
        <ul className="card-grid" style={{ gap: 14 }}>
          {t.fazemos.map((i) => (
            <li key={i.title} className="note-card">
              <h3>{i.title}</h3>
              <p>{i.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="alt">
        <SectionHead title={s.paraQuemTitle} />
        <CheckList items={t.paraQuem} />
      </Section>
      <Section>
        <SectionHead title={s.comeca.title} />
        <StepList items={s.comeca.passos} />
      </Section>
      <CtaFinal direct message={t.mensagem} />
    </>
  );
}
