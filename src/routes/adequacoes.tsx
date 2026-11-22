import { createFileRoute, redirect } from "@tanstack/react-router";

/** Endereço antigo: laudos e adequações agora são uma seção de /obras (redirecionamento permanente). */
export const Route = createFileRoute("/adequacoes")({
  beforeLoad: () => {
    throw redirect({ to: "/obras", hash: "laudos-adequacoes", statusCode: 301 });
  },
});
