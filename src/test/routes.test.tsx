import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";

const paths = [
  "/",
  "/condominios",
  "/empresas",
  "/como-funciona",
  "/check-up",
  "/planos",
  "/adequacoes",
  "/novas-implantacoes",
  "/projetos",
  "/euler",
  "/compromissos",
  "/quem-somos",
  "/perguntas-frequentes",
  "/contato",
  "/privacidade",
];

describe("rotas do site", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  it.each(paths)("existe a rota %s", (path) => {
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });
  it("uma rota inexistente cai no 404", () => {
    expect(router.matchRoutes("/nao-existe").at(-1)?.routeId).toBe(rootRouteId);
  });
});
