import { Camera, ClipboardCheck } from "lucide-react";

interface Sistema {
  nome: string;
  status: string;
  tom: string;
  mudanca: string;
  nota: string;
}

interface Relatorio {
  titulo: string;
  resumoTitulo: string;
  resumo: readonly { label: string; valor: string; tom: string }[];
  sistemasTitulo: string;
  sistemas: readonly Sistema[];
  fotosTitulo: string;
  fotos: string;
  proximosTitulo: string;
  proximos: readonly string[];
  legenda: string;
  nota: string;
}

/** Relatório de Saúde do Imóvel: exemplo ilustrativo com dados fictícios. */
export function HealthReport({ r }: { r: Relatorio }) {
  return (
    <figure className="health-report">
      <div className="hr-header">
        <div className="hr-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <h3>{r.titulo}</h3>
      </div>

      <div className="hr-body">
        <div className="hr-main">
          <p className="hr-label">{r.sistemasTitulo}</p>
          <ul className="hr-systems">
            {r.sistemas.map((s) => (
              <li key={s.nome} className="hr-system">
                <div className="hr-system-top">
                  <span className="hr-system-name">{s.nome}</span>
                  <span className={`pill pill-${s.tom}`}>{s.status}</span>
                </div>
                <p className="hr-system-note">{s.nota}</p>
                <span className="hr-change">{s.mudanca}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="hr-side">
          <div>
            <p className="hr-label">{r.resumoTitulo}</p>
            <ul className="hr-summary">
              {r.resumo.map((x) => (
                <li key={x.label} className={`hr-count hr-count-${x.tom}`}>
                  <strong>{x.valor}</strong>
                  <span>{x.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="hr-box">
            <p className="hr-label">
              <Camera size={14} aria-hidden="true" /> {r.fotosTitulo}
            </p>
            <p>{r.fotos}</p>
          </div>
          <div className="hr-box">
            <p className="hr-label">
              <ClipboardCheck size={14} aria-hidden="true" /> {r.proximosTitulo}
            </p>
            <ul className="hr-next">
              {r.proximos.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <figcaption>
        <span>{r.legenda}</span>
        <em>{r.nota}</em>
      </figcaption>
    </figure>
  );
}
