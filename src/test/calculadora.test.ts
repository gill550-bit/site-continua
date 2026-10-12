import { describe, expect, it } from "vitest";
import {
  custoReativo,
  mensagemComparacao,
  parseNumero,
  planoMaisProximo,
  resumoSimulacao,
} from "../lib/calculadora";

describe("calculadora de impacto", () => {
  it("lê números em formato brasileiro", () => {
    expect(parseNumero("1500")).toBe(1500);
    expect(parseNumero("1.500")).toBe(1500);
    expect(parseNumero("1.500,50")).toBe(1500.5);
    expect(parseNumero("R$ 80")).toBe(80);
    expect(parseNumero("12.345.678")).toBe(12345678);
    expect(parseNumero("12.5")).toBe(12.5);
    expect(parseNumero("abc")).toBeNaN();
    expect(parseNumero("")).toBeNaN();
  });
  it("soma reparos + tempo + paradas, com a conta aberta", () => {
    const r = custoReativo({
      gasto: 18000,
      horas: 10,
      valorHora: 80,
      paradas: 3,
      custoParada: 1500,
    });
    expect(r.gasto).toBe(18000);
    expect(r.tempo).toBe(10 * 80 * 12);
    expect(r.paradas).toBe(4500);
    expect(r.total).toBe(18000 + 9600 + 4500);
  });
  it("ignora valores negativos", () => {
    expect(custoReativo({ gasto: -5, horas: -1, valorHora: 10 }).total).toBe(0);
  });
  it("escolhe o plano de valor anual mais próximo, nunca o Gestão", () => {
    expect(planoMaisProximo(10000).key).toBe("start");
    expect(planoMaisProximo(30000).key).toBe("essencial");
    expect(planoMaisProximo(900000).key).toBe("operacao");
  });
  it("sem preços públicos, não compara com plano nenhum", () => {
    const msg = mensagemComparacao(50000, false);
    expect(msg).toMatch(/check-up/);
    expect(msg).not.toMatch(/R\$/);
  });
  it("com preços, se o plano custar mais, o argumento passa a ser previsibilidade e registro", () => {
    const msg = mensagemComparacao(5000, true);
    expect(msg).toMatch(/previsibilidade/);
    expect(msg).toMatch(/Start/);
  });
  it("o resumo para WhatsApp traz o total", () => {
    const r = custoReativo({ gasto: 1000, horas: 1, valorHora: 100 });
    expect(resumoSimulacao(r)).toContain("Total estimado por ano");
  });
});
