import { Building2, Camera, ChevronRight, ClipboardCheck, FileText, Paintbrush, Plug } from "lucide-react";
import { content } from "@/content";
import simbolo from "@/assets/simbolo.png";

const icones = [Building2, Plug, Paintbrush, ClipboardCheck, Camera, FileText] as const;

/** Ficha digital ilustrativa do imóvel: mesmos itens da lista, sem nenhum dado inventado. */
export function PassaporteFicha({ items }: { items: readonly string[] }) {
  return (
    <div className="cf-pass-wrap">
      <div className="cf-pass">
        <div className="cf-pass-bar">
          <img src={simbolo} alt="" aria-hidden="true" width={30} height={22} />
          <p>{content.comoFunciona.passaporte.title}</p>
          <span className="cf-pass-tag">Exemplo ilustrativo</span>
        </div>
        <ul>
          {items.map((t, i) => {
            const Icone = icones[i % icones.length]!;
            return (
              <li key={t}>
                <span className="cf-pass-ico">
                  <Icone size={20} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="cf-pass-txt">{t}</span>
                <ChevronRight size={18} aria-hidden="true" className="cf-pass-go" />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
