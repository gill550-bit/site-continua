import { describe, expect, it } from "vitest";
import { MOSTRAR_PRECOS, WHATSAPP_NUMERO, EMAIL_CONTATO, getWhatsappUrl } from "../content";
describe("commercial configuration", () => {
  it("keeps prices hidden by default", () => {
    expect(MOSTRAR_PRECOS).toBe(false);
  });
  it("uses the real WhatsApp number", () => {
    expect(WHATSAPP_NUMERO).toBe("5531983307272");
    expect(getWhatsappUrl()).toBe("https://wa.me/5531983307272");
  });
  it("keeps email as a placeholder", () => {
    expect(EMAIL_CONTATO).toBe("[EMAIL_CONTATO]");
  });
});
