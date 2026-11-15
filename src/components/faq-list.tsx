import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { track } from "@/lib/tracking";
import { useWebMCP } from "use-webmcp-tool";
import { runWebMCPTool } from "@/lib/webmcp-telemetry";

export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  useWebMCP({
    name: "read_page_faq", description: "Consultar as perguntas e respostas presentes nesta página.",
    annotations: { readOnlyHint: true },
    execute: () => runWebMCPTool("read_page_faq", () => items.map(({ q, a }) => `${q}\n${a}`).join("\n\n")),
  });
  return (
    <Accordion
      type="single"
      collapsible
      {...(items[0] ? { defaultValue: items[0].q } : {})}
      className="faq"
      onValueChange={(v) => v && track("abrir_faq", { pergunta: v })}
    >
      {items.map((it) => (
        <AccordionItem key={it.q} value={it.q}>
          <AccordionTrigger>{it.q}</AccordionTrigger>
          <AccordionContent>{it.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
