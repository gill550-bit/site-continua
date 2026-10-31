import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { content, faqJsonLd, organizationJsonLd, pageHead } from "@/content";
import { DirectButton } from "@/components/direct";
import { CtaFinal, Section, SectionHead } from "@/components/sections";
import { FaqList } from "@/components/faq-list";
import { ParaQuemE } from "@/components/para-quem-e";
import { SuppliersBlock } from "@/components/suppliers-block";
import { ServicesVisual } from "@/components/services-visual";
import { TrustBanner } from "@/components/trust-banner";
import { InstagramFeed } from "@/components/instagram-feed";
import heroFallback from "@/assets/condominio-1024.webp";
import hero640 from "@/assets/condominio-640.webp";
import hero1536 from "@/assets/condominio-1536.webp";
import { useWebMCP } from "use-webmcp-tool";
import { runWebMCPTool } from "@/lib/webmcp-telemetry";

export const Route = createFileRoute("/")({
  head: () => pageHead("/", [organizationJsonLd(), faqJsonLd(content.faq.slice(0, 3))]),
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
      text: h.unico.cards[0]?.text ?? "",
    },
    {
      icon: "cpu" as const,
      title: "Engenharia por trás de cada intervenção",
      text: h.unico.cards[1]?.text ?? "",
    },
    {
      icon: "files" as const,
      title: "Relatório em até 5 dias",
      text: h.unico.cards[2]?.text ?? "",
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
          <div className="hero-actions">
            <DirectButton variant="hero" />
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
      <CtaFinal direct />
    </>
  );
}
