import { describe, expect, it } from "vitest";
import { MOSTRAR_PRECOS, WHATSAPP_NUMERO, EMAIL_CONTATO, getWhatsappUrl } from "../content";
describe("commercial configuration", () => {
  it("keeps prices hidden by default", () => {
    expect(MOSTRAR_PRECOS).toBe(false);
  });
  it("keeps WhatsApp as an inactive placeholder", () => {
    expect(WHATSAPP_NUMERO).toBe("[WHATSAPP_NUMERO]");
    expect(getWhatsappUrl()).toBeNull();
  });
  it("keeps email as a placeholder", () => {
    expect(EMAIL_CONTATO).toBe("[EMAIL_CONTATO]");
  });
});
