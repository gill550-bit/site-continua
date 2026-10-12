import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Building2, BriefcaseBusiness, MapPin, CircleCheck } from "lucide-react";
import simbolo from "@/assets/simbolo.png.asset.json";
import { content, organizationJsonLd, pageHead } from "@/content";
import { HomeWhatsapp } from "@/components/whatsapp";
import {
  CardGrid,
  CheckupButton,
  CtaFinal,
  Icon,
  Section,
  SectionHead,
  StepList,
} from "@/components/sections";
import { Frentes } from "@/components/frentes";
import { PainelMock } from "@/components/mockups";
import { PlanCards } from "@/components/plan-cards";
import { FaqList } from "@/components/faq-list";
import heroFallback from "@/assets/condominio-1024.webp";
import hero640 from "@/assets/condominio-640.webp";
import hero1536 from "@/assets/condominio-1536.webp";

export const Route = createFileRoute("/")({
  head: () => pageHead("/", [organizationJsonLd()]),
  component: Index,
});

const compromissoIcons = ["wallet", "search", "files"] as const;

function Index() {
  const h = content.home;
  return (
    <>
      <section className="home-hero">
        <img
          className="hero-image"
          src={heroFallback}
          srcSet={`${hero640} 640w, ${heroFallback} 1024w, ${hero1536} 1536w`}
          sizes="100vw"
          alt={h.photoAlt}
          width={1536}
          height={1024}
          fetchPriority="high"
        />
        <div className="hero-overlay" />
        <div className="hero-inner">
          <p className="eyebrow">{content.slogan}</p>
          <h1>
            {h.headingLines.map((line, index) => (
              <span key={line} className={index > 1 ? "heading-highlight" : "heading-line"}>
                {line}
                {index < 3 && (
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
            <CheckupButton posicao="hero" label={h.primary} />
            <HomeWhatsapp />
          </div>
          <p className="microcopy">
            <CircleCheck size={16} aria-hidden="true" />
            {h.micro}
          </p>
          <div className="hero-location">
            <MapPin size={14} aria-hidden="true" />
            {content.region}
          </div>
        </div>
        <div className="hero-photo-caption">{h.photoLabel}</div>
      </section>

      {/* 2. Faixa de credibilidade: só fatos verdadeiros */}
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

      <section className="audience">
        <p className="section-eyebrow">{h.audienceLabel}</p>
        <div className="audience-heading">
          <h2>{h.audienceTitle}</h2>
          <img src={simbolo.url} alt="" className="audience-marker" />
        </div>
        <div className="audience-grid">
          <Link className="audience-card" to="/condominios">
            <Building2 size={31} aria-hidden="true" />
            <div>
              <h3>{content.pages["/condominios"].title}</h3>
              <p>{h.condoText}</p>
            </div>
            <ArrowUpRight size={21} aria-hidden="true" />
          </Link>
          <Link className="audience-card" to="/empresas">
            <BriefcaseBusiness size={30} aria-hidden="true" />
            <div>
              <h3>{content.pages["/empresas"].title}</h3>
              <p>{h.businessText}</p>
            </div>
            <ArrowUpRight size={21} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 3. O problema */}
      <Section tone="alt">
        <SectionHead eyebrow={h.problem.eyebrow} title={h.problem.title} />
        <CardGrid items={h.problem.cards} cols={4} />
        <h3 className="sub-title">{h.problem.ladderTitle}</h3>
        <ol className="ladder">
          {h.problem.ladder.map((l) => (
            <li key={l.label}>
              <b>{l.label}</b>
              <p>{l.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 4. Os 3 compromissos */}
      <Section tone="dark">
        <SectionHead eyebrow={h.compromissos.eyebrow} title={h.compromissos.title} />
        <ul className="card-grid cols-3">
          {h.compromissos.items.map((c, i) => (
            <li key={c.title} className="info-card">
              <span className="info-icon">
                <Icon name={compromissoIcons[i] ?? "shield"} />
              </span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
        <Link to="/compromissos" className="section-link">
          {h.compromissos.link}
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </Section>

      {/* 5. As 3 frentes de impacto */}
      <Section>
        <SectionHead eyebrow={h.frentes.eyebrow} title={h.frentes.title} />
        <Frentes />
      </Section>

      {/* 6. Como funciona em 3 passos */}
      <Section tone="alt">
        <SectionHead eyebrow={h.steps.eyebrow} title={h.steps.title} />
        <StepList items={h.steps.items} />
        <Link to="/como-funciona" className="section-link">
          {h.steps.link}
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </Section>

      {/* 7. Painel de Impacto (exemplo ilustrativo) */}
      <Section>
        <SectionHead eyebrow={h.painel.eyebrow} title={h.painel.title} text={h.painel.text} />
        <div className="home-mock">
          <PainelMock />
        </div>
        <Link to="/check-up" className="section-link">
          {h.painel.link}
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </Section>

      {/* 8. Planos (resumo) */}
      <Section tone="alt">
        <SectionHead eyebrow={h.planos.eyebrow} title={h.planos.title} text={h.planos.text} />
        <PlanCards compact />
        <Link to="/planos" className="section-link">
          {h.planos.link}
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </Section>

      {/* 9. Perguntas frequentes */}
      <Section>
        <SectionHead title={h.faqTitle} />
        <FaqList items={content.faq.slice(0, 5)} />
        <Link to="/perguntas-frequentes" className="section-link">
          {h.faqLink}
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </Section>

      {/* 10. CTA final */}
      <CtaFinal />
    </>
  );
}
