import { ArrowDown, ArrowRight, CircleCheck, ClipboardList, Tag } from "lucide-react";
import { content } from "@/content";

const etapas = [
  { label: "Escopo", Icone: ClipboardList },
  { label: "Preço e prazo", Icone: Tag },
  { label: "Sua aprovação", Icone: CircleCheck },
] as const;

/** Cartão em destaque: o orçamento separado em três etapas, ligadas por setas. */
export function ForaEscopo() {
  const t = content.comoFunciona.foraEscopo;
  return (
    <div className="cf-scope">
      <div className="cf-scope-text">
        <h2>{t.title}</h2>
        <p>{t.text}</p>
      </div>
      <ol className="cf-scope-steps">
        {etapas.map(({ label, Icone }, i) => (
          <li key={label}>
            {i > 0 && (
              <>
                <ArrowRight className="cf-arrow-h" size={22} aria-hidden="true" />
                <ArrowDown className="cf-arrow-v" size={22} aria-hidden="true" />
              </>
            )}
            <span className="cf-scope-step">
              <span className="cf-scope-ico">
                <Icone size={26} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span>{label}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
