import fotoGilliard from "@/assets/socio-gilliard.webp";
import { createFileRoute } from "@tanstack/react-router";
import { content, MOSTRAR_VALORES, pageHead } from "@/content";
import { CardGrid, CtaFinal, PageHeader, Section, SectionHead } from "@/components/sections";

export const Route = createFileRoute("/quem-somos")({
  head: () => pageHead("/quem-somos"),
  component: Page,
});

function Page() {
  const q = content.quemSomos;
  return (
    <>
      <PageHeader h1={q.h1} lead={q.lead} />
      <Section>
        <div className="prose-block">
          {q.historia.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      </Section>
      <Section tone="alt">
        <SectionHead title={q.atrasTitle} text={q.atras} />
        <ul className="card-grid cols-2">
          {q.socios.map((s) => (
            <li key={s.nome} className="note-card partner">
              {s.nome === "Gilliard Soares" ? (
                <img
                  className="partner-photo partner-photo-img"
                  src={fotoGilliard}
                  alt={`Foto de ${s.nome}`}
                  width={400}
                  height={400}
                  loading="lazy"
                />
              ) : (
                <div className="partner-photo" role="img" aria-label={`Foto de ${s.nome}`}>
                  {q.fotoPlaceholder}
                </div>
              )}
              <div>
                <h3>{s.nome}</h3>
                <p className="role">{s.formacao}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="prose-note">{q.megawatt}</p>
        <p className="prose-note">
          <strong>{q.compromisso}</strong>
        </p>
      </Section>
      <Section tone="alt">
        <div className="card-grid cols-2">
          <div className="mv-card">
            <h3>{q.missaoTitle}</h3>
            <p>{q.missao}</p>
          </div>
          <div className="mv-card">
            <h3>{q.visaoTitle}</h3>
            <p>{q.visao}</p>
          </div>
        </div>
      </Section>
      {/* Os valores só aparecem com MOSTRAR_VALORES = true (desligado por enquanto). */}
      {MOSTRAR_VALORES && (
        <Section>
          <SectionHead title={q.valoresTitle} />
          <ul className="card-grid cols-3">
            {q.valores.map((v) => (
              <li key={v.nome} className="note-card">
                <h3>{v.nome}</h3>
                <p>{v.texto}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <Section>
        <SectionHead title={q.regiaoTitle} text={q.regiao} />
      </Section>
      <CtaFinal />
    </>
  );
}
