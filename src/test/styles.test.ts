import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/styles.css", "utf8");

describe("estilos da página /como-funciona", () => {
  it.each([
    ".cf-hero",
    ".cf-open-card",
    ".cf-cycle-list",
    ".cf-prio-card",
    ".cf-scope",
    ".cf-cta-shade",
    ".cf-cta-mark",
  ])("mantém o estilo de %s", (seletor) => {
    expect(css).toContain(seletor + " {");
  });
});
