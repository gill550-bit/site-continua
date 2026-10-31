import { describe, expect, it } from "vitest";
import { content } from "../content";
import { applySiteTexts, editableDefaults, validateTextEdit } from "../lib/site-text";

describe("site text editing", () => {
  it("rejects banned promises", () => {
    expect(validateTextEdit("home.subtitle", "Somos o mais barato")).toMatch(/mais barato/);
    expect(validateTextEdit("home.subtitle", "Com garantia total")).toMatch(/garantia/);
    expect(validateTextEdit("home.subtitle", "Emitimos laudo")).toMatch(/laudo/);
  });
  it("rejects unknown and blocked paths", () => {
    expect(validateTextEdit("nao.existe", "x")).not.toBeNull();
    expect(validateTextEdit("integrations.approve", "x")).not.toBeNull();
    expect(editableDefaults().has("home.subtitle")).toBe(true);
  });
  it("applies and reverts edits", () => {
    const original = content.home.subtitle;
    applySiteTexts([{ path: "home.subtitle", value: "Novo texto" }]);
    expect(content.home.subtitle).toBe("Novo texto");
    applySiteTexts([]);
    expect(content.home.subtitle).toBe(original);
  });
});
