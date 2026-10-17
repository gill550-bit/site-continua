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

/** Prova mensal da Home: 3 indicadores, só valores, e a legenda do exemplo. */
export function ProvaMock({ compact }: { compact?: boolean } = {}) {
  const p = content.home.prova;
  const indicadores = compact ? p.indicadores.slice(0, 3) : p.indicadores;
  return (
    <figure className="mock mock-prova" aria-label={p.title}>
      <ul className="kpi-grid">
        {indicadores.map((k) => (
          <li key={k.label} className="kpi">
            <span className="kpi-label">{k.label}</span>
            <span className="kpi-value">{k.valor}</span>
            {k.nota && <span className="kpi-foot">({k.nota})</span>}
          </li>
        ))}
      </ul>
      <figcaption>{content.seal}</figcaption>
    </figure>
  );
}

/** Relatório de Check-up: modelo ilustrativo. Status = texto + ícone + cor (nunca só cor). */
export function RelatorioMock() {
  const r = content.checkup.relatorioExemplo;
  return (
    <figure className="mock report" aria-label={r.titulo}>
      <div className="mock-bar">
        <strong>{r.titulo}</strong>
        <Seal />
      </div>
      <p className="mock-sub">{r.sub}</p>
      <dl className="report-meta">
        {r.meta.map((m) => (
          <div key={m.label}>
            <dt>{m.label}</dt>
            <dd>{m.valor}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mock-h">{r.resumoTitle}</h3>
      <ul className="kpi-grid">
        {r.contagens.map((c) => (
          <li key={c.nome} className="kpi">
            <span className="kpi-value">{c.n}</span>
            <span className={`pill pill-${c.tom}`}>{c.nome}</span>
            <span className="kpi-foot">{c.nota}</span>
          </li>
        ))}
      </ul>
      <p className="report-text">{r.resumoTexto}</p>

      <h3 className="mock-h">{r.sistemasTitle}</h3>
      <div className="report-table">
        <table className="rtable">
          <thead>
            <tr>
              {r.colunasSistema.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {r.sistemas.map((s) => (
              <tr key={s.nome}>
                <td data-label={r.colunasSistema[0]}>{s.nome}</td>
                <td data-label={r.colunasSistema[1]}>{s.pontos}</td>
                <td data-label={r.colunasSistema[2]}>
                  <span className={`pill pill-${s.tom}`}>{s.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mock-note">{r.legendaClasses}</p>

      <h3 className="mock-h">{r.anomaliasTitle}</h3>
      <div className="report-table">
        <table className="rtable">
          <thead>
            <tr>
              {r.colunasAnomalia.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {r.anomalias.map((a) => (
              <tr key={a.n}>
                <td data-label={r.colunasAnomalia[0]}>{a.n}</td>
                <td data-label={r.colunasAnomalia[1]}>{a.achado}</td>
                <td data-label={r.colunasAnomalia[2]}>{a.ref}</td>
                <td data-label={r.colunasAnomalia[3]}>{a.prior}</td>
                <td data-label={r.colunasAnomalia[4]}>{a.prazo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mock-note">{r.legendaPrioridades}</p>

      <h3 className="mock-h">{r.planoTitulo}</h3>
      <div className="report-table">
        <table className="rtable">
          <thead>
            <tr>
              {r.colunasPlano.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {r.plano.map((a) => (
              <tr key={a.prazo}>
                <td data-label={r.colunasPlano[0]}>{a.prazo}</td>
                <td data-label={r.colunasPlano[1]}>{a.item}</td>
                <td data-label={r.colunasPlano[2]}>{a.tipo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="report-box">
        <h3 className="mock-h">{r.indicacaoTitle}</h3>
        <p className="report-text">{r.indicacao}</p>
      </div>
      <div className="report-box">
        <h3 className="mock-h">{r.limitacoesTitle}</h3>
        <p className="report-text">{r.limitacoes}</p>
      </div>
      <ul className="report-sign">
        {r.assinaturas.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </figure>
  );
}
