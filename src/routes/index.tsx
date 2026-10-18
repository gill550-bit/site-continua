import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { content, organizationJsonLd, pageHead } from "@/content";
import { DirectButton } from "@/components/direct";
import {
  CheckupButton,
  CtaFinal,
  Icon,
  Section,
  SectionHead,
  StepList,
} from "@/components/sections";
import { ProvaMock } from "@/components/mockups";
import { FaqList } from "@/components/faq-list";
import heroFallback from "@/assets/condominio-1024.webp";
import hero640 from "@/assets/condominio-640.webp";
import hero1536 from "@/assets/condominio-1536.webp";
import iconPintura from "@/assets/icons/pintura.svg";
import iconEletrica from "@/assets/icons/eletrica.svg";
import iconHidraulica from "@/assets/icons/hidraulica.svg";
import iconGesso from "@/assets/icons/gesso-acabamentos.svg";
import iconCivil from "@/assets/icons/civil-alvenaria.svg";
import iconDemais from "@/assets/icons/demais-servicos.svg";

export const Route = createFileRoute("/")({
  head: () => pageHead("/", [organizationJsonLd()]),
  component: Index,
});

const servicoIcons: Record<string, string> = {
  pintura: iconPintura,
  eletrica: iconEletrica,
  hidraulica: iconHidraulica,
  "gesso-acabamentos": iconGesso,
  "civil-alvenaria": iconCivil,
  "demais-servicos": iconDemais,
};

function Index() {
  const h = content.home;
  return (
    <>
      {/* 1. Capa */}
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
            <a href="#como-funciona" className="hero-link">
              {h.verComoFunciona} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="microcopy">
            <CircleCheck size={16} aria-hidden="true" />
            {h.micro}
          </p>
        </div>
        <div className="hero-photo-caption">{h.photoLabel}</div>
      </section>

      <div className="credibility">
        <ul>
          {h.credibility.map((t) => (
            <li key={t}>
              <CircleCheck size={18} aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* 2. Um responsável. Um histórico. Um contato. */}
      <Section tone="dark">
        <SectionHead title={h.unico.title} />
        <ul className="card-grid cols-3">
          {h.unico.cards.map((c) => (
            <li key={c.title} className="info-card">
              <span className="info-icon">
                <Icon name={c.icon} />
              </span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 3. O que cuidamos */}
      <Section>
        <SectionHead title={h.cuidamos.title} />
        <ul className="service-grid">
          {h.cuidamos.itens.map((i) => (
            <li key={i.key} className="service-card">
              <img
                src={servicoIcons[i.key]}
                alt=""
                aria-hidden="true"
                width={40}
                height={40}
                loading="lazy"
              />
              <span>{i.label}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* 4. Como funciona */}
      <Section tone="alt" id="como-funciona">
        <SectionHead title={h.steps.title} />
        <StepList items={h.steps.items} />
      </Section>

      {/* 5. Prova mensal */}
      <Section>
        <SectionHead title={h.prova.title} text={h.prova.subtitle} />
        <div className="home-mock">
          <ProvaMock compact />
        </div>
      </Section>

      {/* 6. Perguntas frequentes + fechamento */}
      <Section tone="alt">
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
