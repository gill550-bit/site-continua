import { useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ClipboardCheck,
  HardHat,
  MapPin,
  TriangleAlert,
} from "lucide-react";
import { content } from "@/content";
import { Section, SectionHead } from "@/components/sections";
import { DirectButton } from "@/components/direct";
import { FaqList } from "@/components/faq-list";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/tracking";
import topo1376 from "@/assets/obras-topo-1376w.webp";
import topo768 from "@/assets/obras-topo-768w.webp";
import faixa1376 from "@/assets/obras-faixa-1376w.webp";
import faixa768 from "@/assets/obras-faixa-768w.webp";
import eletrica640 from "@/assets/obras-eletrica-640w.webp";
import eletrica960 from "@/assets/obras-eletrica-960w.webp";
import hidraulica640 from "@/assets/obras-hidraulica-640w.webp";
import hidraulica960 from "@/assets/obras-hidraulica-960w.webp";
import alvenaria640 from "@/assets/obras-alvenaria-640w.webp";
import alvenaria960 from "@/assets/obras-alvenaria-960w.webp";
import estrutura640 from "@/assets/obras-estrutura-metalica-640w.webp";
import estrutura960 from "@/assets/obras-estrutura-metalica-960w.webp";
import terra640 from "@/assets/obras-terraplanagem-640w.webp";
import terra960 from "@/assets/obras-terraplanagem-960w.webp";
import laudos640 from "@/assets/obras-laudos-adequacoes-640w.webp";
import laudos960 from "@/assets/obras-laudos-adequacoes-960w.webp";

type Foto = { src: string; srcSet?: string; w: number; h: number; provisoria?: boolean };

/** Fotos de cada frente (4:3, 640 e 960 px). null = foto ainda não enviada. */
const foto = (p: string, g: string): Foto => ({
  src: g,
  srcSet: `${p} 640w, ${g} 960w`,
  w: 960,
  h: 720,
});
const fotosFrentes: Record<string, Foto | null> = {
  eletrica: foto(eletrica640, eletrica960),
  hidraulica: foto(hidraulica640, hidraulica960),
  alvenaria: foto(alvenaria640, alvenaria960),
  "estrutura-metalica": foto(estrutura640, estrutura960),
  terraplanagem: foto(terra640, terra960),
  "laudos-adequacoes": foto(laudos640, laudos960),
};

/** Antes e depois de cada obra realizada (fotos reais). null = ainda não enviadas. */
const fotosCasos: ReadonlyArray<{ antes: Foto; depois: Foto } | null> = [];

const icones = {
  capacete: HardHat,
  prancheta: ClipboardCheck,
  aprovado: BadgeCheck,
  mapa: MapPin,
} as const;

function FotoPendente({ nome }: { nome: string }) {
  return (
    <div className="obr-foto obr-foto-pendente" role="img" aria-label={`Foto pendente: ${nome}`}>
      <span>[FOTO PENDENTE: {nome}]</span>
    </div>
  );
}

function FotoFrente({ id, alt }: { id: string; alt: string }) {
  const f = fotosFrentes[id];
  if (!f) return <FotoPendente nome={`obras-${id}`} />;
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
      {f.provisoria && <span className="obr-tag-provisoria">[FOTO PROVISÓRIA]</span>}
    </div>
  );
}

/** Comparação antes/depois com controle deslizante (funciona com toque, mouse e teclado). */
function AntesDepois({ indice }: { indice: number }) {
  const r = content.obras.realizadas;
  const fotos = fotosCasos[indice] ?? null;
  const [pos, setPos] = useState(50);
  return (
    <div className="obr-ad-wrap">
      <div className="obr-ad" style={{ "--pos": `${pos}%` } as CSSProperties}>
        {fotos ? (
          <img
            src={fotos.depois.src}
            alt={`${r.depois}: ${r.casos[indice]?.escopo ?? ""}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="obr-ad-vazio obr-ad-vazio-depois">[FOTO DEPOIS]</div>
        )}
        <div className="obr-ad-antes">
          {fotos ? (
            <img
              src={fotos.antes.src}
              alt={`${r.antes}: ${r.casos[indice]?.escopo ?? ""}`}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="obr-ad-vazio">[FOTO ANTES]</div>
          )}
        </div>
        <span className="obr-ad-linha" aria-hidden="true" />
        <span className="obr-ad-rotulo obr-ad-rotulo-antes" aria-hidden="true">
          {r.antes}
        </span>
        <span className="obr-ad-rotulo obr-ad-rotulo-depois" aria-hidden="true">
          {r.depois}
        </span>
      </div>
      <input
        className="obr-ad-range"
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={r.arraste}
      />
    </div>
  );
}

/** Página central de obras, laudos e adequações (/obras). Textos em content.obras. */
export function ObrasPagina() {
  const o = content.obras;
  const fale = content.solucoes.fale;
  const temCasos = o.realizadas.casos.length > 0;
  const atalhos = [
    ...o.frentes.map((f) => ({ id: f.id, nome: f.nome })),
    { id: o.projetos.id, nome: o.projetos.nome },
  ];
  return (
    <div className="sol-page obr-page">
      <header className="sol-topo">
        <img
          className="sol-topo-img obr-topo-img"
          src={topo1376}
          srcSet={`${topo768} 768w, ${topo1376} 1376w`}
          sizes="100vw"
          alt={o.fotoAlt}
          width={1376}
          height={768}
          decoding="async"
          fetchPriority="high"
        />
        <div className="sol-topo-shade" aria-hidden="true" />
        <div className="sol-topo-inner">
          <Link to="/" className="sol-back">
            <ArrowLeft size={16} aria-hidden="true" />
            {content.ui.back}
          </Link>
          <p className="sol-selo">{content.slogan}</p>
          <h1>{o.h1}</h1>
          <p className="sol-lead">{o.lead}</p>
          <div className="obr-topo-acoes">
            <DirectButton
              variant="hero"
              message={o.mensagem}
              label={o.botao}
              botao={`${fale} - Topo obras`}
            />
            {temCasos && (
              <Button asChild variant="heroOutline" size="cta">
                <a href="#obras-realizadas">{o.botaoObras}</a>
              </Button>
            )}
          </div>
        </div>
      </header>

      <div className="sol-destaque">
        <div className="sol-destaque-inner">
          <TriangleAlert size={26} aria-hidden="true" />
          <p>{o.destaque.texto}</p>
          <DirectButton
            className="sol-btn-sm"
            message={o.destaque.mensagem}
            label={o.destaque.botao}
            botao={`${fale} - Vistoria`}
          />
        </div>
      </div>

      <nav className="obr-atalhos" aria-label={o.atalhosLabel}>
        <ul>
          {atalhos.map((a) => (
            <li key={a.id}>
              <a href={`#${a.id}`}>{a.nome}</a>
            </li>
          ))}
        </ul>
      </nav>

      {o.frentes.map((f, i) => (
        <section key={f.id} id={f.id} className={`obr-frente${i % 2 ? " obr-frente-alt" : ""}`}>
          <div className="obr-frente-inner">
            <h2>{f.nome}</h2>
            <FotoFrente id={f.id} alt={f.fotoAlt} />
            <div className="obr-frente-texto">
              {f.fazemos.length > 0 && (
                <>
                  <h3>{o.fazemosTitulo}</h3>
                  <ul className="obr-lista">
                    {f.fazemos.map((x) => (
                      <li key={x}>
                        <Check size={18} aria-hidden="true" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {f.quando.length > 0 && (
                <>
                  <h3>{o.quandoTitulo}</h3>
                  <ul className="obr-quando">
                    {f.quando.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </>
              )}
              {"chamada" in f && <p className="obr-chamada">{f.chamada}</p>}
              <DirectButton message={f.mensagem} label={f.botao} botao={`${fale} - ${f.nome}`} />
            </div>
          </div>
        </section>
      ))}

      <section id={o.projetos.id} className="obr-frente obr-projetos">
        <div className="obr-frente-inner obr-projetos-inner">
          <h2>{o.projetos.nome}</h2>
          <p>{o.projetos.texto}</p>
          <Link to="/projetos" className="obr-link">
            {o.projetos.link}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <div className="sol-faixa-foto obr-faixa">
        <img
          src={faixa1376}
          srcSet={`${faixa768} 768w, ${faixa1376} 1376w`}
          sizes="100vw"
          alt={o.faixaAlt}
          width={1376}
          height={768}
          loading="lazy"
          decoding="async"
        />
        <div className="sol-faixa-foto-shade" aria-hidden="true" />
        <p>{o.faixa}</p>
      </div>

      {temCasos && (
        <Section id="obras-realizadas" className="obr-ancora">
          <SectionHead title={o.realizadas.titulo} text={o.realizadas.texto} />
          <ul className="obr-casos">
            {o.realizadas.casos.map((c, i) => (
              <li key={i} className="obr-caso">
                <AntesDepois indice={i} />
                <dl>
                  <dt>{o.realizadas.rotulos.tipo}</dt>
                  <dd>{c.tipo}</dd>
                  <dt>{o.realizadas.rotulos.regiao}</dt>
                  <dd>{c.regiao}</dd>
                  <dt>{o.realizadas.rotulos.escopo}</dt>
                  <dd>{c.escopo}</dd>
                </dl>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section tone="alt">
        <SectionHead title={o.comoFunciona.titulo} />
        <ol className="sol-steps obr-steps">
          {o.comoFunciona.passos.map((p, n) => (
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

      <Section>
        <SectionHead title={o.diferenciais.titulo} />
        <ul className="sol-grid obr-difs">
          {o.diferenciais.itens.map((d) => {
            const Ico = icones[d.icone as keyof typeof icones] ?? HardHat;
            return (
              <li key={d.title} className="sol-card">
                <span className="sol-ico" aria-hidden="true">
                  <Ico size={24} />
                </span>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="alt">
        <SectionHead title={o.paraQuem.titulo} />
        <ul className="sol-contrata sol-contrata-claro">
          {o.paraQuem.itens.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.exemplo}</p>
            </li>
          ))}
        </ul>
      </Section>

      {o.mostrarFaq && (
        <Section>
          <SectionHead title={o.faqTitulo} />
          <FaqList items={o.faq} />
        </Section>
      )}

      <section className="cta-final sol-fecho">
        <div className="section-inner">
          <h2>{o.fecho.title}</h2>
          <p>{o.fecho.text}</p>
          <div className="cta-actions">
            <DirectButton
              variant="hero"
              message={o.mensagem}
              label={o.fecho.botao}
              botao={`${fale} - Fecho obras`}
            />
          </div>
          <Link
            to="/check-up"
            className="sol-fecho-link"
            onClick={() => track("clique_checkup", { posicao: "fecho-obras" })}
          >
            {content.solucoes.checkupLink}
          </Link>
        </div>
      </section>
    </div>
  );
}
