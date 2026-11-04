import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  BookCheck,
  ClipboardCheck,
  CloudLightning,
  Droplets,
  Factory,
  HardHat,
  ListChecks,
  PaintRoller,
  PlugZap,
  TriangleAlert,
  Snowflake,
  Wrench,
  Zap,
} from "lucide-react";
import { content } from "@/content";
import { CheckList, CtaFinal, Section, SectionHead } from "@/components/sections";
import { DirectButton } from "@/components/direct";
import topoAdequacoes from "@/assets/topo-adequacoes.webp";
import topoNovas from "@/assets/topo-novas-implantacoes.webp";
import topoProjetos from "@/assets/topo-projetos.webp";

type Chave = "adequacoes" | "novasImplantacoes" | "projetos";

const fotos: Record<Chave, { src: string; w: number; h: number }> = {
  adequacoes: { src: topoAdequacoes, w: 1600, h: 900 },
  novasImplantacoes: { src: topoNovas, w: 1600, h: 900 },
  projetos: { src: topoProjetos, w: 1376, h: 768 },
};

const icones = {
  raio: Zap,
  raios: CloudLightning,
  plug: PlugZap,
  prancheta: ClipboardCheck,
  chave: Wrench,
  livro: BookCheck,
  lista: ListChecks,
  fabrica: Factory,
  gota: Droplets,
  floco: Snowflake,
  rolo: PaintRoller,
  capacete: HardHat,
} as const;

/** Página de solução (Adequações, Novas implantações, Projetos): mesmo layout, textos no content.ts. */
export function SolucaoPagina({ chave }: { chave: Chave }) {
  const s = content.solucoes;
  const t = s[chave];
  const foto = fotos[chave];
  type Faixa = { texto: string; links: readonly { label: string; to: string }[] };
  const faixa = "faixa" in t ? (t.faixa as Faixa) : null;
  const fecho = "fecho" in t ? (t.fecho as { title: string; text: string; botao: string }) : null;
  type Item = { icone: string; title: string; text: string };
  const grupos = "grupos" in t ? (t.grupos as readonly { titulo: string; itens: readonly Item[] }[]) : null;
  const destaque = "destaque" in t ? (t.destaque as { texto: string; botao: string }) : null;
  const itens = t.fazemos as readonly Item[];
  const faixaFoto = "faixaFoto" in t ? (t.faixaFoto as string) : null;
  const contratar =
    "comoContratar" in t
      ? (t.comoContratar as { title: string; tom: "claro" | "escuro"; itens: readonly { title: string; text: string }[] })
      : null;
  const card = (i: Item) => {
    const Ico = icones[i.icone as keyof typeof icones] ?? Wrench;
    return (
      <li key={i.title} className="sol-card">
        <span className="sol-ico" aria-hidden="true">
          <Ico size={24} />
        </span>
        <h3>{i.title}</h3>
        <p>{i.text}</p>
      </li>
    );
  };
  return (
    <div className="sol-page">
      <header className="sol-topo">
        <img
          className="sol-topo-img"
          src={foto.src}
          alt={t.fotoAlt}
          width={foto.w}
          height={foto.h}
          decoding="async"
        />
        <div className="sol-topo-shade" aria-hidden="true" />
        <div className="sol-topo-inner">
          <Link to="/" className="sol-back">
            <ArrowLeft size={16} aria-hidden="true" />
            {content.ui.back}
          </Link>
          <p className="sol-selo">{content.slogan}</p>
          <h1>{t.h1}</h1>
          <p className="sol-lead">{t.lead}</p>
          <DirectButton variant="hero" message={t.mensagem} label={s.fale} />
        </div>
      </header>

      {destaque && (
        <div className="sol-destaque">
          <div className="sol-destaque-inner">
            <TriangleAlert size={26} aria-hidden="true" />
            <p>{destaque.texto}</p>
            <DirectButton
              className="sol-btn-sm"
              message={t.mensagem}
              label={destaque.botao}
            />
          </div>
        </div>
      )}

      <Section>
        <SectionHead title={t.fazemosTitle} />
        {grupos ? (
          grupos.map((g) => (
            <div key={g.titulo} className="sol-grupo">
              <h3 className="sol-grupo-titulo">{g.titulo}</h3>
              <ul className="sol-grid">{g.itens.map(card)}</ul>
            </div>
          ))
        ) : (
          <ul className="sol-grid">{itens.map(card)}</ul>
        )}
      </Section>

      {faixaFoto && (
        <div className="sol-faixa-foto">
          <img
            src={topoAdequacoes}
            alt={content.solucoes.adequacoes.fotoAlt}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
          />
          <div className="sol-faixa-foto-shade" aria-hidden="true" />
          <p>{faixaFoto}</p>
        </div>
      )}

      <Section tone="alt">
        <SectionHead title={s.paraQuemTitle} />
        <CheckList items={t.paraQuem} />
      </Section>
      {contratar && (
        <Section tone={contratar.tom === "escuro" ? "dark" : "default"}>
          <SectionHead title={contratar.title} />
          <ul className={contratar.tom === "escuro" ? "sol-contrata" : "sol-contrata sol-contrata-claro"}>
            {contratar.itens.map((i) => (
              <li key={i.title}>
                <h3>{i.title}</h3>
                <p>{i.text}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {faixa && (
        <div className="sol-faixa">
          <div className="sol-faixa-inner">
            <p>{faixa.texto}</p>
            <div className="sol-faixa-links">
              {faixa.links.map((l) => (
                <Link key={l.to} to={l.to as "/"}>
                  {l.label}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      <Section>
        <SectionHead title={s.comeca.title} />
        <ol className="sol-steps">
          {s.comeca.passos.map((p, n) => (
            <li key={p.title}>
              <span className="sol-step-num" aria-hidden="true">
                {n + 1}
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {fecho ? (
        <section className="cta-final sol-fecho">
          <div className="section-inner">
            <h2>{fecho.title}</h2>
            <p>{fecho.text}</p>
            <div className="cta-actions">
              <DirectButton variant="hero" message={t.mensagem} label={fecho.botao} />
            </div>
            <Link to="/check-up" className="sol-fecho-link">
              {s.checkupLink}
            </Link>
          </div>
        </section>
      ) : (
        <CtaFinal direct message={t.mensagem} label={s.fale} />
      )}
    </div>
  );
}
