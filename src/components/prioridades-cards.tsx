import { content } from "@/content";

const classes = ["p1", "p2", "p3", "p4"] as const;

/** Prioridades dos chamados em cartões largos: a intensidade da cor mostra a urgência. */
export function PrioridadesCards() {
  const c = content.comoFunciona;
  return (
    <ul className="cf-prio">
      {c.prioridades.map((r, i) => (
        <li key={r.nivel} className={`cf-prio-card cf-${classes[i % classes.length]}`}>
          <p className="cf-prio-tag">
            <strong>{r.nivel}</strong>
            <span>{r.nome}</span>
          </p>
          <div className="cf-prio-col">
            <p className="cf-prio-label">{c.prioridadesCols[1]}</p>
            <p>{r.quando}</p>
          </div>
          <div className="cf-prio-col">
            <p className="cf-prio-label">{c.prioridadesCols[2]}</p>
            <p>{r.ex}</p>
          </div>
          <div className="cf-prio-col">
            <p className="cf-prio-label">{c.prioridadesCols[3]}</p>
            <p>
              <strong>{r.prazo}</strong>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
