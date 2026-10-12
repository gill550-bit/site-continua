import { describe, expect, it, vi } from "vitest";
import { buildPayload, leadSchema, maskWhatsapp, submitLead } from "../lib/leads";
import { getWhatsappUrl, whatsappMessage } from "../content";

const valido = {
  nome: "Maria Souza",
  whatsapp: "(31) 99999-9999",
  voceE: "sindico" as const,
  local: "Venda Nova, Belo Horizonte",
  email: "",
  mensagem: "",
  consentimento: true as const,
  website: "",
};

describe("formulário de check-up", () => {
  it("aceita um pedido completo", () => {
    expect(leadSchema.safeParse(valido).success).toBe(true);
  });
  it("exige consentimento LGPD", () => {
    const r = leadSchema.safeParse({ ...valido, consentimento: false });
    expect(r.success).toBe(false);
  });
  it("rejeita WhatsApp sem DDD, e-mail inválido e opção vazia", () => {
    expect(leadSchema.safeParse({ ...valido, whatsapp: "9999-9999" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valido, email: "sem-arroba" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valido, voceE: "" }).success).toBe(false);
  });
  it("aplica a máscara do telefone", () => {
    expect(maskWhatsapp("31999999999")).toBe("(31) 99999-9999");
    expect(maskWhatsapp("3133334444")).toBe("(31) 3333-4444");
  });
  it("sem webhook configurado, nunca declara sucesso", async () => {
    const fetchMock = vi.fn();
    const r = await submitLead(
      leadSchema.parse(valido),
      "/contato",
      "",
      fetchMock as unknown as typeof fetch,
    );
    expect(r).toBe("indisponivel");
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("com webhook, envia JSON com origem e consentimento", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    const r = await submitLead(
      leadSchema.parse(valido),
      "/planos",
      "https://exemplo.test/hook",
      fetchMock as unknown as typeof fetch,
    );
    expect(r).toBe("enviado");
    const body = JSON.parse(fetchMock.mock.calls[0]![1].body as string);
    expect(body.origem).toBe("/planos");
    expect(body.consentimentoLgpd).toBe(true);
    expect(body.website).toBeUndefined();
  });
  it('resposta com erro ou rede fora vira "erro", sem perder os dados', async () => {
    const ruim = vi.fn().mockResolvedValue({ ok: false });
    expect(
      await submitLead(
        leadSchema.parse(valido),
        "/",
        "https://x.test",
        ruim as unknown as typeof fetch,
      ),
    ).toBe("erro");
    const queda = vi.fn().mockRejectedValue(new Error("offline"));
    expect(
      await submitLead(
        leadSchema.parse(valido),
        "/",
        "https://x.test",
        queda as unknown as typeof fetch,
      ),
    ).toBe("erro");
  });
  it("honeypot preenchido: finge sucesso e não envia nada", async () => {
    const fetchMock = vi.fn();
    const parsed = { ...leadSchema.parse(valido), website: "spam" };
    expect(
      await submitLead(parsed, "/", "https://x.test", fetchMock as unknown as typeof fetch),
    ).toBe("enviado");
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("o payload não leva o campo honeypot", () => {
    expect("website" in buildPayload(leadSchema.parse(valido), "/")).toBe(false);
  });
});

describe("WhatsApp", () => {
  it("com número válido monta o link com a mensagem da página de origem", () => {
    const url = getWhatsappUrl("5531999999999", whatsappMessage("Planos"));
    expect(url).toContain("https://wa.me/5531999999999?text=");
    expect(decodeURIComponent(url!)).toContain("(página Planos)");
  });
  it("rejeita número inválido", () => {
    expect(getWhatsappUrl("[WHATSAPP_NUMERO]")).toBeNull();
    expect(getWhatsappUrl("123")).toBeNull();
  });
});
