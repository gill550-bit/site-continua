import * as TabsPrimitive from "@radix-ui/react-tabs";
import { content } from "@/content";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CheckList } from "@/components/sections";

/** As 3 frentes de impacto: abas no desktop, acordeão no mobile (a troca é feita por CSS). */
export function Frentes() {
  const { items, title } = content.home.frentes;
  const first = items[0]?.key ?? "dinheiro";
  return (
    <>
      <div className="frentes-tabs">
        <TabsPrimitive.Root defaultValue={first}>
          <TabsPrimitive.List className="tab-list" aria-label={title}>
            {items.map((i) => (
              <TabsPrimitive.Trigger key={i.key} value={i.key} className="tab-btn">
                {i.tab}
              </TabsPrimitive.Trigger>
            ))}
          </TabsPrimitive.List>
          {items.map((i) => (
            <TabsPrimitive.Content key={i.key} value={i.key} className="tab-panel">
              <h3>{i.title}</h3>
              <CheckList items={i.points} />
            </TabsPrimitive.Content>
          ))}
        </TabsPrimitive.Root>
      </div>
      <div className="frentes-acc">
        <Accordion type="single" collapsible defaultValue={first} className="faq">
          {items.map((i) => (
            <AccordionItem key={i.key} value={i.key}>
              <AccordionTrigger>{i.tab}</AccordionTrigger>
              <AccordionContent>
                <p>
                  <strong>{i.title}</strong>
                </p>
                <CheckList items={i.points} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </>
  );
}
