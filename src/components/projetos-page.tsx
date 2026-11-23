import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ClipboardCheck,
  FileDown,
  FileText,
  ListChecks,
  Map as MapIcon,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { content } from "@/content";
import { Section, SectionHead } from "@/components/sections";
import { DirectButton } from "@/components/direct";
import { FaqList } from "@/components/faq-list";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/tracking";
import topoProjetos from "@/assets/topo-projetos.webp";
import eletrico640 from "@/assets/projeto-eletrico-640w.webp";
import eletrico960 from "@/assets/projeto-eletrico-960w.webp";
import hidro640 from "@/assets/projeto-hidrossanitario-640w.webp";
import hidro960 from "@/assets/projeto-hidrossanitario-960w.webp";
import civil640 from "@/assets/projeto-civil-640w.webp";
import civil960 from "@/assets/projeto-civil-960w.webp";
import estrutura640 from "@/assets/projeto-estrutura-metalica-640w.webp";
import estrutura960 from "@/assets/projeto-estrutura-metalica-960w.webp";

type Foto = { src: string; srcSet?: string; w: number; h: number };

/** Foto de topo: provisória até chegar a foto real da equipe ou de um projeto da CONTÍNUA. */
const TOPO_PROVISORIO = true;

/** Imagens de cada disciplina (4:3, 640 e 960 px). null = ainda não enviada. */
const foto = (p: string, g: string): Foto => ({ src: g, srcSet: `${p} 640w, ${g} 960w`, w: 960, h: 720 });
const fotosDisciplinas: Record<string, Foto | null> = {
  eletrico: foto(eletrico640, eletrico960),
  hidrossanitario: foto(hidro640, hidro960),
  civil: foto(civil640, civil960),
  "estrutura-metalica": foto(estrutura640, estrutura960),
};

/** Projeto x obra pronta de cada caso (imagens reais, dados borrados). null = ainda não enviadas. */
const fotosCasos: ReadonlyArray<{ projeto: Foto; obra: Foto } | null> = [null, null, null];

const iconesPorque = { regularizar: ShieldCheck, vistoria: ClipboardCheck, retrabalho: Wrench } as const;
const iconesRecebe = {
  planta: MapIcon,
  memorial: FileText,
  lista: ListChecks,
  art: BadgeCheck,
  arquivos: FileDown,
} as const;

function Pendente({ nome, className = "obr-foto" }: { nome: string; className?: string }) {
  return (
    <div className={`${className} obr-foto-pendente`} role="img" aria-label={`Imagem pendente: ${nome}`}>
      <span>[FOTO PENDENTE: {nome}]</span>
    </div>
  );
}

function FotoDisciplina({ id, alt }: { id: string; alt: string }) {
  const f = fotosDisciplinas[id];
  if (!f) return <Pendente nome={`projeto-${id}`} />;
  return (
    <div className="obr-foto">
      <img
        src={f.src}
        {...(f.srcSet ? { srcSet: f.srcSet, sizes: "(min-width: 900px) 560px, 100vw" } : {})}
        alt={alt}
        width={f.w}
        height={f.h}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

/** Página de projetos de engenharia (/projetos). Textos em content.projetosPagina. */
export function ProjetosPagina() {
  const p = content.projetosPagina;
  const fale = content.solucoes.fale;
  const temCasos = p.realizados.casos.length > 0;
  return (
    <div className="sol-page obr-page prj-page">
      <header className="sol-topo">
        <img
          className="sol-topo-img"
          src={topoProjetos}
          alt={p.fotoAlt}
          width={1376}
          height={768}
          decoding="async"
          fetchPriority="high"
        />
        <div className="sol-topo-shade" aria-hidden="true" />
        <div className="sol-topo-inner">
          {TOPO_PROVISORIO && <p className="obr-tag-provisoria prj-tag-topo">[FOTO PROVISÓRIA: trocar por foto real]</p>}
          <Link to="/" className="sol-back">
            <ArrowLeft size={16} aria-hidden="true" />
            {content.ui.back}
          </Link>
          <p className="sol-selo">{content.slogan}</p>
          <h1>{p.h1}</h1>
          <p className="sol-lead">{p.lead}</p>
          <div className="obr-topo-acoes">
            <DirectButton variant="hero" message={p.mensagem} label={p.botao} botao={`${fale} - Topo projetos`} />
            {temCasos && (
              <Button asChild variant="heroOutline" size="cta">
                <a href="#projetos-realizados">{p.botaoRealizados}</a>
              </Button>
            )}
          </div>
        </div>
      </header>

      <nav className="obr-atalhos" aria-label={p.atalhosLabel}>
        <ul>
          {p.disciplinas.map((d) => (
            <li key={d.id}>
              <a href={`#${d.id}`}>{d.nome}</a>
            </li>
          ))}
        </ul>
      </nav>

      {p.disciplinas.map((d, i) => (
        <section key={d.id} id={d.id} className={`obr-frente${i % 2 ? " obr-frente-alt" : ""}`}>
          <div className="obr-frente-inner">
            <h2>{d.nome}</h2>
            <FotoDisciplina id={d.id} alt={d.fotoAlt} />
            <div className="obr-frente-texto">
              <h3>{p.incluiTitulo}</h3>
              <ul className="obr-lista">
                {d.inclui.map((x) => (
                  <li key={x}>
                    <Check size={18} aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
              <h3>{p.quandoTitulo}</h3>
              <ul className="obr-quando">
                {d.quando.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <DirectButton message={d.mensagem} label={d.botao} botao={`${fale} - Projeto ${d.nome}`} />
              <Link to="/obras" hash={d.obra.hash} className="prj-link-obra">
                {d.obra.label}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      ))}

      <Section>
        <SectionHead title={p.porque.titulo} />
        <ul className="sol-grid">
          {p.porque.itens.map((it) => {
            const Ico = iconesPorque[it.icone as keyof typeof iconesPorque] ?? ShieldCheck;
            return (
              <li key={it.title} className="sol-card">
                <span className="sol-ico" aria-hidden="true">
                  <Ico size={24} />
                </span>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="alt">
        <SectionHead title={p.recebe.titulo} />
        <ul className="prj-recebe">
          {p.recebe.itens.map((it) => {
            const Ico = iconesRecebe[it.icone as keyof typeof iconesRecebe] ?? FileText;
            return (
              <li key={it.text}>
                <span className="sol-ico" aria-hidden="true">
                  <Ico size={22} />
                </span>
                {it.text}
              </li>
            );
          })}
        </ul>
      </Section>

      <Section>
        <SectionHead title={p.comoFunciona.titulo} />
        <ol className="sol-steps prj-steps">
          {p.comoFunciona.passos.map((s, n) => (
            <li key={s.title}>
              <span className="sol-step-num" aria-hidden="true">
                {n + 1}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              {"link" in s && (
                <Link to="/obras" className="prj-link-obra">
                  {s.link}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              )}
            </li>
          ))}
        </ol>
      </Section>

      <div className="prj-diferencial">
        <p>{p.diferencial}</p>
      </div>

      {temCasos && (
        <Section id="projetos-realizados" className="obr-ancora">
          <SectionHead title={p.realizados.titulo} text={p.realizados.texto} />
          <ul className="obr-casos">
            {p.realizados.casos.map((c, i) => {
              const f = fotosCasos[i] ?? null;
              return (
                <li key={i} className="obr-caso">
                  <div className="prj-par">
                    {(["projeto", "obra"] as const).map((lado) => (
                      <figure key={lado}>
                        {f ? (
                          <img
                            src={f[lado].src}
                            alt={`${p.realizados[lado]}: ${c.disciplina}, ${c.tipo}`}
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <Pendente nome={p.realizados[lado]} className="prj-par-foto" />
                        )}
                        <figcaption>{p.realizados[lado]}</figcaption>
                      </figure>
                    ))}
                  </div>
                  <dl>
                    <dt>{p.realizados.rotulos.tipo}</dt>
                    <dd>{c.tipo}</dd>
                    <dt>{p.realizados.rotulos.regiao}</dt>
                    <dd>{c.regiao}</dd>
                    <dt>{p.realizados.rotulos.disciplina}</dt>
                    <dd>{c.disciplina}</dd>
                    <dt>{p.realizados.rotulos.problema}</dt>
                    <dd>{c.problema}</dd>
                  </dl>
                </li>
              );
            })}
          </ul>
        </Section>
      )}

      <Section tone="alt">
        <SectionHead title={p.paraQuem.titulo} />
        <ul className="sol-contrata sol-contrata-claro prj-paraquem">
          {p.paraQuem.itens.map((it) => (
            <li key={it.title}>
              <h3>{it.title}</h3>
              <p>{it.exemplo}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHead title={p.faqTitulo} />
        <FaqList items={p.faq} />
      </Section>

      <section className="cta-final sol-fecho">
        <div className="section-inner">
          <h2>{p.fecho.title}</h2>
          <p>{p.fecho.text}</p>
          <div className="cta-actions">
            <DirectButton variant="hero" message={p.mensagem} label={p.fecho.botao} botao={`${fale} - Fecho projetos`} />
          </div>
          <Link
            to="/check-up"
            className="sol-fecho-link"
            onClick={() => track("clique_checkup", { posicao: "fecho-projetos" })}
          >
            {content.solucoes.checkupLink}
          </Link>
        </div>
      </section>
    </div>
  );
}
