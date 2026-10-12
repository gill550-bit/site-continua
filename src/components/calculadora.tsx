import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { content, formatBRL, MOSTRAR_PRECOS } from "@/content";
import { Button } from "@/components/ui/button";
import { WhatsappButton } from "@/components/whatsapp";
import {
  custoReativo,
  mensagemComparacao,
  parseNumero,
  resumoSimulacao,
  type CalcResult,
} from "@/lib/calculadora";
import { track } from "@/lib/tracking";

type Campo = "gasto" | "horas" | "valorHora" | "paradas" | "custoParada";
const campos: readonly Campo[] = ["gasto", "horas", "valorHora", "paradas", "custoParada"];

/** Calculadora "Qual é o impacto no seu imóvel?". O cálculo roda só no navegador; nada é enviado. */
export function Calculadora() {
  const t = content.calculadora;
  const [valores, setValores] = useState<Record<Campo, string>>({
    gasto: "",
    horas: "",
    valorHora: "",
    paradas: "",
    custoParada: "",
  });
  const [resultado, setResultado] = useState<CalcResult | null>(null);
  const [erro, setErro] = useState(false);

  function calcular(e: FormEvent) {
    e.preventDefault();
    const n = (c: Campo) => parseNumero(valores[c]);
    const gasto = n("gasto");
    const horas = n("horas");
    const valorHora = n("valorHora");
    if ([gasto, horas, valorHora].some((v) => Number.isNaN(v) || v < 0)) {
      setErro(true);
      setResultado(null);
      return;
    }
    const opcional = (c: Campo) => (Number.isNaN(n(c)) ? 0 : n(c));
    setErro(false);
    setResultado(
      custoReativo({
        gasto,
        horas,
        valorHora,
        paradas: opcional("paradas"),
        custoParada: opcional("custoParada"),
      }),
    );
    track("uso_calculadora");
  }

  return (
    <div className="calc">
      <form className="calc-card" onSubmit={calcular} noValidate>
        <h3>{t.title}</h3>
        <p>{t.lead}</p>
        <div className="form-grid">
          {campos.map((c) => (
            <div key={c} className={`field${c === "gasto" ? " full" : ""}`}>
              <label htmlFor={`calc-${c}`}>{t.campos[c].label}</label>
              <input
                id={`calc-${c}`}
                className="control"
                inputMode="decimal"
                autoComplete="off"
                placeholder={t.campos[c].placeholder}
                value={valores[c]}
                aria-invalid={
                  erro && ["gasto", "horas", "valorHora"].includes(c) && valores[c] === ""
                    ? true
                    : undefined
                }
                onChange={(e) => setValores({ ...valores, [c]: e.target.value })}
              />
            </div>
          ))}
        </div>
        {erro && (
          <p className="field-error" role="alert" style={{ marginTop: 14 }}>
            {t.erro}
          </p>
        )}
        <div className="calc-actions">
          <Button type="submit" variant="hero" size="cta">
            {t.calcular}
          </Button>
        </div>
      </form>

      <div className="calc-card" aria-live="polite">
        <h3>{t.resultadoTitle}</h3>
        {resultado ? (
          <>
            <div className="calc-result">
              <div className="calc-line">
                <span>{t.linhas.gasto}</span>
                <span>{formatBRL(resultado.gasto)}</span>
              </div>
              <div className="calc-line">
                <span>{t.linhas.tempo}</span>
                <span>{formatBRL(resultado.tempo)}</span>
              </div>
              <div className="calc-line">
                <span>{t.linhas.paradas}</span>
                <span>{formatBRL(resultado.paradas)}</span>
              </div>
              <div className="calc-line total">
                <span>{t.linhas.total}</span>
                <span>{formatBRL(resultado.total)}</span>
              </div>
            </div>
            <p className="calc-msg">{mensagemComparacao(resultado.total, MOSTRAR_PRECOS)}</p>
            <p className="calc-tag">{t.rotulo}</p>
            <div className="calc-actions">
              <Button asChild variant="hero" size="cta">
                <Link to={content.ctaTo}>
                  {t.cta}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
              <WhatsappButton
                variant="outlineLight"
                message={resumoSimulacao(resultado)}
                label={t.whatsapp}
              />
            </div>
          </>
        ) : (
          <p className="calc-empty">{t.rotulo}</p>
        )}
      </div>
    </div>
  );
}
