import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { content, pageHead } from "@/content";
import { PrioridadesCards } from "@/components/prioridades-cards";
import { ForaEscopo } from "@/components/fora-escopo";
import { Abertura } from "@/components/abertura";
import { RotinaCiclo } from "@/components/rotina-ciclo";
import { HealthReport } from "@/components/health-report";
import heroFallback from "@/assets/condominio-1024.webp";
import hero640 from "@/assets/condominio-640.webp";
import hero1536 from "@/assets/condominio-1536.webp";
import simbolo from "@/assets/simbolo.png";
import { CtaFinal, Section, SectionHead } from "@/components/sections";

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
      <Section className="cf-sec cf-white cf-from-dark cf-open-sec">
        <Abertura />
      </Section>
      <Section tone="dark" className="cf-sec cf-from-white">
        <SectionHead title={c.rotinaTitle} />
        <RotinaCiclo items={c.rotina} />
      </Section>
      <Section tone="alt" className="cf-sec cf-from-dark">
        <SectionHead title={c.prova.title} text={c.prova.subtitle} />
        <HealthReport r={c.prova.relatorio} />
      </Section>
      <Section className="cf-sec cf-white cf-from-gray">
        <SectionHead title={c.prioridadesTitle} />
        <PrioridadesCards />
        <p className="prose-note">{c.prioridadesNota}</p>
      </Section>
      <Section tone="alt" className="cf-sec cf-from-white cf-compact">
        <ForaEscopo />
      </Section>
      <div className="cf-cta">
        <img
          className="cf-cta-img"
          src={heroFallback}
          srcSet={`${hero640} 640w, ${heroFallback} 1024w, ${hero1536} 1536w`}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width={1536}
          height={1024}
          loading="lazy"
          decoding="async"
        />
        <div className="cf-cta-shade" />
        <img className="cf-cta-mark" src={simbolo} alt="" aria-hidden="true" />
        <CtaFinal direct />
      </div>
    </div>
  );
}
