import { content, formatBRL, plans, type Plan } from "@/content";

export type CalcInput = {
  gasto: number;
  horas: number;
  valorHora: number;
  paradas?: number;
  custoParada?: number;
};

export type CalcResult = { gasto: number; tempo: number; paradas: number; total: number };

/** Aceita "1500", "1.500", "1.500,50", "R$ 1500". Retorna NaN se não for número. */
export function parseNumero(raw: string): number {
  const limpo = raw.replace(/[^\d.,-]/g, "").trim();
  if (!limpo) return NaN;
  // Com vírgula, o ponto é separador de milhar ("1.500,50"). Sem vírgula, "1.500" e "12.345.678"
  // também são milhares (formato brasileiro); qualquer outro ponto é decimal ("12.5").
  const milhares = /^-?\d{1,3}(\.\d{3})+$/.test(limpo);
  const normal = limpo.includes(",")
    ? limpo.replace(/\./g, "").replace(",", ".")
    : milhares
      ? limpo.replace(/\./g, "")
      : limpo;
  return Number(normal);
}

export function custoReativo(i: CalcInput): CalcResult {
  const gasto = Math.max(0, i.gasto);
  const tempo = Math.max(0, i.horas) * Math.max(0, i.valorHora) * 12;
  const paradas = Math.max(0, i.paradas ?? 0) * Math.max(0, i.custoParada ?? 0);
  return { gasto, tempo, paradas, total: gasto + tempo + paradas };
}

type PlanoComPreco = Extract<Plan, { anual: number }>;

/** Plano (exceto Gestão) cujo valor anual é o mais próximo do custo estimado. */
export function planoMaisProximo(total: number): PlanoComPreco {
  const candidatos = plans.filter((p): p is PlanoComPreco => p.anual !== null);
  return candidatos.reduce((melhor, p) =>
    Math.abs(p.anual - total) < Math.abs(melhor.anual - total) ? p : melhor,
  );
}

/** Texto de comparação. Sem preços públicos, não compara: manda levar os números ao check-up. */
export function mensagemComparacao(total: number, mostrarPrecos: boolean): string {
  if (!mostrarPrecos) return content.calculadora.semPrecos;
  const plano = planoMaisProximo(total);
  const modelo =
    plano.anual > total ? content.calculadora.comPrecos.menor : content.calculadora.comPrecos.maior;
  return modelo
    .replace("{plano}", plano.name)
    .replace("{valor}", formatBRL(plano.anual))
    .replace("{reativo}", formatBRL(total));
}

/** Resumo em texto para enviar por WhatsApp. */
export function resumoSimulacao(r: CalcResult): string {
  return [
    "Olá! Fiz a simulação no site da CONTÍNUA:",
    `Reparos e urgências: ${formatBRL(r.gasto)}`,
    `Meu tempo: ${formatBRL(r.tempo)}`,
    `Paradas: ${formatBRL(r.paradas)}`,
    `Total estimado por ano: ${formatBRL(r.total)}`,
    "Quero saber mais sobre o check-up.",
  ].join("\n");
}
