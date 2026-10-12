import { content } from "@/content";
import { Seal } from "@/components/sections";

const statusTom: Record<string, string> = {
  Melhorou: "ok",
  Estável: "neutro",
  Piorou: "alerta",
  Nova: "neutro",
  Resolvida: "ok",
};

/** Painel de Impacto: exemplo ilustrativo com dados fictícios e selo obrigatório. */
export function PainelMock() {
  const p = content.painelExemplo;
  return (
    <figure className="mock" aria-label={p.titulo}>
      <div className="mock-bar">
        <strong>{p.titulo}</strong>
        <Seal />
      </div>
      <ul className="kpi-grid">
        {p.indicadores.map((k) => (
          <li key={k.label} className="kpi">
            <span className="kpi-label">{k.label}</span>
            <span className="kpi-value">{k.valor}</span>
            <span className="kpi-foot">
              <span className={`pill pill-${statusTom[k.status]}`}>{k.status}</span>
              <span>
                {p.comparacao}: {k.delta}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <figcaption>{p.legenda}</figcaption>
    </figure>
  );
}

/** Relatório de Saúde do Imóvel: modelo ilustrativo. O status usa texto + ícone + cor (nunca só cor). */
export function RelatorioMock() {
  const r = content.checkup.relatorioExemplo;
  return (
    <figure className="mock" aria-label={r.titulo}>
      <div className="mock-bar">
        <strong>{r.titulo}</strong>
        <Seal />
      </div>
      <p className="mock-sub">{r.imovel}</p>
      <ul className="sys-list">
        {r.sistemas.map((s) => (
          <li key={s.nome}>
            <span>{s.nome}</span>
            <span className={`pill pill-${s.tom}`}>{s.status}</span>
          </li>
        ))}
      </ul>
      <h3 className="mock-h">{r.planoTitulo}</h3>
      <ul className="plan-list">
        {r.plano.map((a) => (
          <li key={a.prazo}>
            <span className="plan-when">{a.prazo}</span>
            <span>{a.item}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
