import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { content, organizationJsonLd, pageHead } from "@/content";
import { DirectButton } from "@/components/direct";
import { CtaFinal, Section, SectionHead } from "@/components/sections";
import { FaqList } from "@/components/faq-list";
import { ParaQuemE } from "@/components/para-quem-e";
import { SuppliersBlock } from "@/components/suppliers-block";
import { ServicesVisual } from "@/components/services-visual";
import { TrustBanner } from "@/components/trust-banner";
import { HealthReport } from "@/components/health-report";
import { InstagramFeed } from "@/components/instagram-feed";
import heroFallback from "@/assets/condominio-1024.webp";
import hero640 from "@/assets/condominio-640.webp";
import hero1536 from "@/assets/condominio-1536.webp";
import { useWebMCP } from "use-webmcp-tool";
import { runWebMCPTool } from "@/lib/webmcp-telemetry";

export const Route = createFileRoute("/")({
  // FAQPage fica só em /perguntas-frequentes: o Google pede a marcação em uma página só.
  head: () => pageHead("/", [organizationJsonLd()]),
  component: Index,
});

function Index() {
  const h = content.home;
  useWebMCP({
    name: "read_home_services", description: "Consultar os serviços apresentados na página inicial da CONTÍNUA.",
    annotations: { readOnlyHint: true },
    execute: () => runWebMCPTool("read_home_services", () => `${content.brand}: ${h.subtitle}\n${h.cuidamos.itens.map(({ label }) => label).join(", ")}`),
  });

  const trustItems = [
    {
      icon: "search" as const,
      title: "Check-up feito por técnico especializado",
      text: "Um técnico especializado visita o imóvel e avalia cada sistema com você.",
    },
    {
      icon: "cpu" as const,
      title: "Engenharia por trás de cada intervenção",
      text: "Antes de agir, a equipe procura a causa do problema, para o reparo não ser refeito.",
    },
    {
      icon: "files" as const,
      title: "Relatório em até 5 dias",
      text: "Depois da visita, você recebe o Relatório de Saúde do Imóvel e só então decide.",
    },
  ];

  const suppliersItems = h.unico.cards.map((c) => ({
    icon: c.icon as "headset" | "siren" | "files",
    title: c.title,
    text: c.text,
  }));

  return (
    <>
      {/* 1. HERO COM CARTÃO FLUTUANTE */}
      <section className="home-hero">
        <img
          className="hero-image"
          src={heroFallback}
          srcSet={`${hero640} 640w, ${heroFallback} 1024w, ${hero1536} 1536w`}
          sizes="100vw"
          alt={h.photoAlt}
          width={1536}
          height={1024}
          loading="eager"
          fetchPriority="high"
        />
        <div className="hero-overlay" />
        <div className="hero-inner">
          <p className="eyebrow">{content.slogan}</p>
          <h1>
            {h.headingLines.map((line, index) => (
              <span key={line} className={index > 1 ? "heading-highlight" : "heading-line"}>
                {line}
                {index < h.headingLines.length - 1 && (
                  <>
                    <br />
                    <span className="sr-only"> </span>
                  </>
                )}
              </span>
            ))}
          </h1>
          <p className="hero-sub">{h.subtitle}</p>
          <p className="hero-cities">{h.cidades}</p>
          <div className="hero-actions">
            <DirectButton variant="hero" label={h.diagnostico.label} message={h.diagnostico.message} />
            <Link to="/como-funciona" className="hero-link">
              {h.verComoFunciona} <span aria-hidden="true">↓</span>
            </Link>
          </div>
          <p className="microcopy">
            <CircleCheck size={16} aria-hidden="true" />
            {h.micro}
          </p>
        </div>
        <div className="hero-photo-caption">{h.photoLabel}</div>
      </section>

      {/* 2. MENOS FORNECEDORES + SINTOMA X CAUSA */}
      <Section>
        <SectionHead title={h.unico.title} />
        <SuppliersBlock items={suppliersItems} />
      </Section>

      {/* 2b. PARA QUEM É */}
      <Section className="cf-sec cf-white cf-who cf-from-bg">
        <SectionHead title={h.paraQuem.title} text={h.paraQuem.lead} />
        <ParaQuemE />
      </Section>

      {/* 3. O QUE CUIDAMOS - COM FOTOS */}
      <Section tone="alt" className="cf-curve cf-from-white">
        <SectionHead title={h.cuidamos.title} />
        <ServicesVisual items={h.cuidamos.itens} />
        <p className="home-links">
          <Link to="/check-up" className="section-link">
            {h.linksInternos.checkup}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <Link to="/compromissos" className="section-link">
            {h.linksInternos.compromissos}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </p>
      </Section>

      {/* 3b. QUATRO SOLUÇÕES */}
      <Section>
        <SectionHead title={h.solucoes.title} text={h.solucoes.subtitle} />
        <ul className="card-grid cols-4">
          {h.solucoes.cards.map((c) => (
            <li key={c.nome} className="note-card">
              <h3>{c.nome}</h3>
              <p>{c.texto}</p>
            </li>
          ))}
        </ul>
        <p className="home-links">
          <Link to="/planos" className="section-link">
            {h.solucoes.botao}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </p>
        <p className="solucoes-linha">{h.solucoes.linha}</p>
      </Section>

      {/* 3c. RELATÓRIO DE EXEMPLO */}
      <Section tone="alt">
        <SectionHead title={h.relatorio.title} text={h.relatorio.text} />
        <HealthReport r={content.comoFunciona.prova.relatorio} />
        <p className="solucoes-linha">{h.relatorio.aviso}</p>
        <p className="home-links">
          <Link to="/como-funciona" className="section-link">
            {h.relatorio.botao}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </p>
      </Section>

      {/* 4. FAIXA DE CONFIANÇA (TÉCNICO + 3 ITEMS) */}
      <TrustBanner items={trustItems} />

      {/* 7. ACOMPANHE NO INSTAGRAM */}
      <Section tone="alt">
        <SectionHead title="Acompanhe no Instagram" />
        <InstagramFeed />
      </Section>

      {/* 8. PERGUNTAS FREQUENTES + FECHAMENTO */}
      <Section>
        <SectionHead title={h.faqTitle} />
        <FaqList items={content.faq.slice(0, 3)} />
        <Link to="/perguntas-frequentes" className="section-link">
          {h.faqLink}
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </Section>
      <CtaFinal direct escrever />
    </>
  );
}
