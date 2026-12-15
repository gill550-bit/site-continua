import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { track } from "@/lib/tracking";
import { useWebMCP } from "use-webmcp-tool";
import { runWebMCPTool } from "@/lib/webmcp-telemetry";

/**
 * Perguntas frequentes com <details>/<summary> nativos: todas as respostas ficam no HTML
 * (Google e leitores de tela leem sem clicar), funcionam sem JavaScript e com teclado.
 * A primeira já vem aberta. O nome em comum faz abrir uma de cada vez nos navegadores atuais.
 */
export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  const grupo = useId();
  useWebMCP({
    name: "read_page_faq", description: "Consultar as perguntas e respostas presentes nesta página.",
    annotations: { readOnlyHint: true },
    execute: () => runWebMCPTool("read_page_faq", () => items.map(({ q, a }) => `${q}\n${a}`).join("\n\n")),
  });
  return (
    <div className="faq">
      {items.map((it, i) => (
        <details key={it.q} className="faq-item" name={grupo} open={i === 0}>
          <summary
            onClick={(e) => {
              // O clique acontece antes de abrir: só registra quando a pergunta está sendo aberta.
              const d = e.currentTarget.parentElement as HTMLDetailsElement | null;
              if (d && !d.open) track("abrir_faq", { pergunta: it.q });
            }}
          >
            <span>{it.q}</span>
            <ChevronDown aria-hidden="true" />
          </summary>
          <div className="faq-resposta">
            <p>{it.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
