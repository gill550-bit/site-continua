import { createFileRoute, redirect } from "@tanstack/react-router";

/** Endereço antigo: a página de obras agora é /obras (redirecionamento permanente). */
export const Route = createFileRoute("/novas-implantacoes")({
  beforeLoad: () => {
    throw redirect({ to: "/obras", statusCode: 301 });
  },
});
