import { describe, expect, it } from "vitest";
import * as C from "../content";
import { pageHead, content, faqJsonLd, organizationJsonLd } from "../content";

/** Todo texto publicável do site, em minúsculas, para checar o que NÃO pode ser prometido. */
function valores(x: unknown): string[] {
  if (typeof x === "string") return [x];
  if (Array.isArray(x)) return x.flatMap(valores);
  if (x && typeof x === "object") return Object.values(x).flatMap(valores);
  return [];
}
// só os textos (valores), não os nomes das chaves
const texto = valores({ content: C.content, plans: C.plans }).join(" \n ").toLowerCase();

describe("o que não prometer (briefing, seção 12)", () => {
  const proibidos: Array<[string, RegExp]> = [
    ['"mais barato"', /mais barato/],
    ["atendimento 24 h", /24\s?h\b|24 horas|24x7/],
    ["prazo fixo de solução", /resolvemos.{0,20}(48|24|72)/],
    ["garantia", /garantia/],
    // ART liberada em 22/11/2026: todo projeto é entregue com ART (confirmado pelo fundador).
    ["RRT", /\brrt\b/],
    ["seguro (produto)", /\bseguro\b/],
    ["carência", /carência/],
    ["taxa de adesão", /taxa de adesão|adesão/],
    ["check-up gratuito", /gratuit|grátis/],
    ["valorização do imóvel", /valoriza/],
    ["custo por hora / hora adicional com valor", /r\$\s?\d+\s?\/?\s?h\b|hora adicional.{0,10}r\$/],
    ["metas internas", /25%.{0,10}(leads|conversão)|40 clientes|comissão|margem/],
    ["área do cliente / login", /área do cliente|faça login|portal do cliente/],
  ];
  it.each(proibidos)("não aparece: %s", (_nome, regex) => {
    expect(texto).not.toMatch(regex);
  });

  it("nenhum texto marcado [CONFIRMAR] vai para o site", () => {
    expect(texto).not.toMatch(/\[confirmar/);
  });

  it("nenhuma outra empresa dos sócios (Megawatt) é citada no site", () => {
    expect(texto).not.toMatch(/megawatt/);
  });

  it("o aviso de que o check-up não é laudo existe", () => {
    expect(C.content.laudoAviso.toLowerCase()).toContain("não substitui laudo técnico");
  });

  it("o aviso de segurança traz 193 e 192", () => {
    expect(C.content.safety).toContain("193");
    expect(C.content.safety).toContain("192");
  });

  it("o Painel de Impacto de exemplo mostra um item que piorou e tem selo", () => {
    expect(content.painelExemplo.indicadores.some((i) => i.status === "Piorou")).toBe(true);
    expect(content.seal.toLowerCase()).toContain("exemplo ilustrativo");
  });
});

describe("chaves de configuração (padrão seguro)", () => {
  it("preços, âncora e valores ficam ocultos", () => {
    expect(C.MOSTRAR_PRECOS).toBe(false);
    expect(C.MOSTRAR_ANCORA_PRECO).toBe(false);
    expect(C.MOSTRAR_VALORES).toBe(false);
  });
  it("GA4 configurado (só carrega com consentimento); sem Pixel; formulário envia ao e-mail da empresa", () => {
    expect(C.GA4_ID).toMatch(/^G-[A-Z0-9]+$/);
    expect(C.META_PIXEL_ID).toBe("");
    expect(C.WEBHOOK_LEADS).toMatch(/^https:\/\//);
  });
  it("os valores existem no conteúdo, prontos para ativar", () => {
    expect(content.quemSomos.valores).toHaveLength(6);
    expect(content.quemSomos.valores.at(-1)?.texto).toBe("Seu imóvel em dia. Todos os dias.");
  });
  it("missão e visão são os textos definidos pelo fundador", () => {
    expect(content.quemSomos.missao).toMatch(/^Manter o imóvel do cliente funcionando/);
    expect(content.quemSomos.visao).toMatch(
      /^Ser a referência em manutenção predial por assinatura, reconhecida/,
    );
  });
});

describe("metadados e dados estruturados", () => {
  const paths = Object.keys(content.pages) as Array<keyof typeof content.pages>;
  it("cada página tem título e descrição próprios", () => {
    const titulos = paths.map((p) => pageHead(p).meta[0]);
    const descricoes = paths.map((p) => content.pages[p].description);
    expect(new Set(titulos.map((t) => JSON.stringify(t))).size).toBe(paths.length);
    expect(new Set(descricoes).size).toBe(paths.length);
    descricoes.forEach((d) => expect(d.length).toBeLessThanOrEqual(160));
  });
  it("com o domínio configurado há canonical e og:url do domínio definitivo", () => {
    const head = pageHead("/planos");
    expect(head.links).toHaveLength(1);
    expect(head.links[0]).toMatchObject({ rel: "canonical", href: "https://continuacorp.com.br/planos" });
    expect(head.meta).toContainEqual({ property: "og:url", content: "https://continuacorp.com.br/planos" });
    expect(head.meta).toContainEqual({ property: "og:image", content: "https://continuacorp.com.br/og-image.png" });
  });
  it("JSON-LD não inventa avaliações, telefone ou endereço", () => {
    const org = JSON.stringify(organizationJsonLd());
    expect(org).not.toMatch(/aggregateRating|"address"|openingHours|priceRange|"review"/);
    expect(org).not.toMatch(/areaServed|Belo Horizonte/);
  });
  it("FAQPage cobre todas as perguntas", () => {
    expect(faqJsonLd().mainEntity).toHaveLength(content.faq.length);
  });
  it("JSON-LD é entregue como script ld+json", () => {
    const head = pageHead("/", [organizationJsonLd()]);
    expect(head.scripts[0]?.type).toBe("application/ld+json");
  });
});
