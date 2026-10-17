import { DirectButton } from "@/components/direct";
import { content, formatBRL, MOSTRAR_PRECOS, plans } from "@/content";

const planDescriptions: Record<string, string> = {
  start:
    "Para imóveis menores, com poucos sistemas: manutenção em dia e um contato único para resolver.",
  essencial: "Para imóveis com mais sistemas e rotina constante de chamados.",
  operacao:
    "Para operações maiores, com muita demanda de manutenção e necessidade de atendimento ágil.",
  gestao: "Para quem administra vários imóveis ou precisa de um escopo sob medida.",
};

/** Cartões dos planos com nova layout: sem franquia, com descrição e botão Direct. */
export function PlanCards({ compact = false }: { compact?: boolean }) {
  const t = content.planosPagina;
  return (
    <ul className="plan-grid plan-grid-new">
      {plans.map((p) => (
        <li key={p.key} className="plan-card plan-card-new">
          <h3>{p.name}</h3>
          <p className="plan-description">{planDescriptions[p.key]}</p>
          <p className="plan-indicator">{t.sobProposta}</p>
          <div className="plan-cta">
            <DirectButton />
          </div>
        </li>
      ))}
    </ul>
  );
}
