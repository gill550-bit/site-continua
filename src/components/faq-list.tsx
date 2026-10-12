import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { track } from "@/lib/tracking";

export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <Accordion
      type="single"
      collapsible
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
