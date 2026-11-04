import { expect, it } from "vitest";
import { publicSiteSummary, publicFaq, publicPages } from "../lib/mcp/public-content";
it("exposes only the allowlisted public content fields", () => {
  expect(Object.keys(publicSiteSummary()).sort()).toEqual(["brand", "description", "service", "services", "slogan"]);
  expect(publicFaq().every((row) => Object.keys(row).sort().join(",") === "answer,question")).toBe(true);
  expect(publicPages()).toHaveLength(14);
  expect(publicPages().some(({ path }) => path === "/login")).toBe(false);
});