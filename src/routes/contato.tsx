import { createFileRoute } from "@tanstack/react-router";
import { content, pageHead } from "@/content";
import { PageHeader, Section } from "@/components/sections";
import { DirectButton } from "@/components/direct";

export const Route = createFileRoute("/contato")({
  head: () => pageHead("/contato"),
  component: Page,
});

function Page() {
  const c = content.contato;
  return (
    <>
      <PageHeader h1={c.h1} lead={c.lead} />
      <Section>
        <div className="contact-simple">
          <div className="contact-cta">
            <DirectButton />
          </div>
          <div className="contact-region">
            <p className="region-label">Região atendida</p>
            <p>{content.region}</p>
          </div>
        </div>
      </Section>
    </>
  );
}
