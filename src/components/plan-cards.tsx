import { content, plans } from "@/content";
import planStart from "@/assets/plano-start-960x600.webp";
import planEssencial from "@/assets/plano-essencial-960x600.webp";
import planOperacao from "@/assets/plano-operacao-960x600.webp";
import planGestao from "@/assets/plano-gestao-960x600.webp";

const planDescriptions: Record<string, string> = {
  start:
    "O cuidado com seu imóvel começa aqui. Um só contato para organizar a manutenção, atender por prioridade e registrar cada serviço com fotos, do chamado à conclusão.",
  essencial:
    "Para imóveis com mais sistemas e chamados frequentes. Manutenção organizada para acompanhar as necessidades da estrutura e manter o cuidado em dia.",
  operacao:
    "Para operações de maior porte e alta demanda de manutenção. Atendimento ágil, prioridades bem definidas e serviços coordenados para reduzir interrupções e manter a rotina funcionando.",
  gestao:
    "Vários imóveis, uma gestão integrada. Coordenação dos chamados, prioridades e registros de cada unidade, com um escopo ajustado às necessidades da sua rede.",
};

const planImages: Record<string, { src: string; alt: string }> = {
  start: {
    src: planStart,
    alt: "Ilustração de uma loja pequena com toldo e um prédio baixo, lado a lado, em tons de verde.",
  },
  essencial: {
    src: planEssencial,
    alt: "Ilustração de uma clínica, um prédio alto de escritórios e uma escola, lado a lado, em tons de verde.",
  },
  operacao: {
    src: planOperacao,
    alt: "Ilustração de um hipermercado grande com carrinho de compras na fachada, estacionamento com carros e um galpão ao lado.",
  },
  gestao: {
    src: planGestao,
    alt: "Ilustração de vários imóveis (loja, prédio, galpão, escola e clínica) ligados por linhas pontilhadas a um único selo de verificado.",
  },
};

/** Cartões dos planos: imagem no topo, descrição e "Saiba mais". */
export function PlanCards() {
  const t = content.planosPagina;
  return (
    <ul className="plan-grid plan-grid-new">
      {plans.map((p) => {
        const img = planImages[p.key];
        return (
          <li key={p.key} className="plan-card plan-card-new">
            {img && (
              <img
                className="plan-card-img"
                src={img.src}
                alt={img.alt}
                width={960}
                height={600}
                loading="lazy"
                decoding="async"
              />
            )}
            <div className="plan-card-body">
              <h3>{p.name}</h3>
              <p className="plan-description">{planDescriptions[p.key]}</p>
              <details className="plan-more">
                <summary>{t.saibaMais}</summary>
                {(t.saibaMaisItens[p.key] ?? []).length > 0 && (
                  <ul>
                    {t.saibaMaisItens[p.key]!.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                )}
              </details>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
