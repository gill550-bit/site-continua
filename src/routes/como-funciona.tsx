import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { content, pageHead } from "@/content";
import { ParaQuemE } from "@/components/para-quem-e";
import { RotinaCiclo } from "@/components/rotina-ciclo";
import { PassaporteFicha } from "@/components/passaporte-ficha";
import heroFallback from "@/assets/condominio-1024.webp";
import hero640 from "@/assets/condominio-640.webp";
import hero1536 from "@/assets/condominio-1536.webp";
import simbolo from "@/assets/simbolo.png";
import {
  CtaFinal,
  Section,
  SectionHead,
} from "@/components/sections";

export const Route = createFileRoute("/como-funciona")({
  head: () => pageHead("/como-funciona"),
  component: Page,
});

/** Destaca "rotina mensal" em verde e impede a quebra de "check-up" no meio. */
function TituloHero({ texto }: { texto: string }) {
  return (
    <>
      {texto.split(/(check-up|rotina mensal)/).map((parte, i) =>
        parte === "check-up" ? (
          <span key={i} className="cf-nowrap">
            {parte}
          </span>
        ) : parte === "rotina mensal" ? (
          <span key={i} className="cf-hl">
            {parte}
          </span>
        ) : (
          parte
        ),
      )}
    </>
  );
}

const marcadores = ["Check-up", "Chamados", "Relatório mensal"] as const;

function Page() {
  const c = content.comoFunciona;
  const p = c.passaporte;
  return (
    <div className="cf-page">
      <header className="cf-hero">
        <img
          className="cf-hero-img"
          src={heroFallback}
          srcSet={`${hero640} 640w, ${heroFallback} 1024w, ${hero1536} 1536w`}
          sizes="100vw"
          alt={content.home.photoAlt}
          width={1536}
          height={1024}
          loading="eager"
          fetchPriority="high"
        />
        <div className="cf-hero-shade" />
        <img className="cf-hero-mark" src={simbolo} alt="" aria-hidden="true" />
        <div className="cf-hero-inner">
          <Link to="/" className="back-link cf-back">
            <ArrowLeft size={16} aria-hidden="true" />
            {content.ui.back}
          </Link>
          <p className="cf-seal">{content.slogan}</p>
          <h1>
            <TituloHero texto={c.h1} />
          </h1>
          <p className="cf-lead">{c.lead}</p>
          <ul className="cf-pills">
            {marcadores.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </header>
      <Section className="cf-sec cf-white cf-from-dark">
        <SectionHead title={c.paraQuem.title} text={c.paraQuem.lead} />
        <ParaQuemE />
      </Section>
      <Section tone="dark" className="cf-sec cf-from-white">
        <SectionHead title={c.rotinaTitle} />
        <RotinaCiclo items={c.rotina} />
      </Section>
      <Section tone="alt" className="cf-sec cf-from-dark">
        <div className="split">
          <SectionHead title={p.title} text={p.text} />
          <PassaporteFicha items={p.itens} />
        </div>
      </Section>
      <Section className="cf-sec cf-white cf-from-gray">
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
      <Section tone="alt" className="cf-sec cf-from-white">
        <SectionHead title={c.foraEscopo.title} text={c.foraEscopo.text} />
      </Section>
      <div className="cf-cta">
        <CtaFinal />
      </div>
    </div>
  );
}
