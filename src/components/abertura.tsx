import { ArrowDown } from "lucide-react";
import { content } from "@/content";

/** Abertura da página: primeiro o diagnóstico, depois a rotina. */
export function Abertura() {
  const t = content.comoFunciona.abertura;
  return (
    <div className="cf-open">
      <p className="cf-open-label">{t.label}</p>
      <h2>
        {t.titleA}
        <span className="cf-open-hl">{t.titleHl}</span>
        {t.titleB}
      </h2>
      <p className="cf-open-text">{t.text}</p>
      <div className="cf-open-card">
        <ol className="cf-open-steps">
          {t.etapas.map((e, i) => (
            <li key={e.title} style={{ ["--i" as string]: i }}>
              <span className="cf-open-num">{i + 1}</span>
              <div className="cf-open-body">
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="cf-open-bridge">
        <ArrowDown size={24} aria-hidden="true" />
        <p>{t.ponte}</p>
      </div>
    </div>
  );
}
