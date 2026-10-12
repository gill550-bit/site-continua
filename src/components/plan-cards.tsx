import { content, formatBRL, MOSTRAR_PRECOS, plans } from "@/content";

/** Cartões dos planos. O preço só aparece com MOSTRAR_PRECOS = true. */
export function PlanCards({ compact = false }: { compact?: boolean }) {
  const t = content.planosPagina;
  return (
    <ul className="plan-grid">
      {plans.map((p) => (
        <li key={p.key} className="plan-card">
          <h3>{p.name}</h3>
          <p className="plan-franquia">
            <span>{t.franquiaLabel}</span>
            <strong>{p.franquia}</strong>
          </p>
          {!compact && p.rollover && (
            <p className="plan-rollover">
              <span>{t.rolloverLabel}</span>
              <strong>{p.rollover}</strong>
            </p>
          )}
          <p className="plan-preco">
            {MOSTRAR_PRECOS && p.mensal ? (
              <>
                <span>{t.aPartirDe}</span> <strong>{formatBRL(p.mensal)}</strong>
                {t.porMes}
              </>
            ) : (
              t.sobProposta
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}
