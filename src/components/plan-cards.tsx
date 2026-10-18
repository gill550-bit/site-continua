import { DirectButton } from "@/components/direct";
import { content, plans } from "@/content";
import planStart from "@/assets/plano-start-960x600.webp";
import planEssencial from "@/assets/plano-essencial-960x600.webp";
import planOperacao from "@/assets/plano-operacao-960x600.webp";
import planGestao from "@/assets/plano-gestao-960x600.webp";

const planDescriptions: Record<string, string> = {
  start:
    "Para quem cuida de um imóvel e quer parar de apagar incêndio: um só contato, atendimento por prioridade e cada serviço registrado com fotos, do chamado ao fim.",
  essencial: "Para imóveis com mais sistemas e rotina constante de chamados.",
  operacao:
    "Para operações maiores, como hipermercados e atacados, com muita demanda de manutenção e necessidade de atendimento ágil.",
  gestao: "Para redes e para quem administra vários imóveis, ou precisa de um escopo sob medida.",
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

/** Cartões dos planos: imagem no topo, descrição, indicação pós check-up e botão Direct. */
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
              />
            )}
            <div className="plan-card-body">
              <h3>{p.name}</h3>
              <p className="plan-description">{planDescriptions[p.key]}</p>
              <p className="plan-indicator">{t.sobProposta}</p>
              <div className="plan-cta">
                <DirectButton />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
