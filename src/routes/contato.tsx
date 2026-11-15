import { createFileRoute } from "@tanstack/react-router";
import { content, pageHead, WHATSAPP_NUMERO } from "@/content";
import { PageHeader, Section } from "@/components/sections";
import { ContactForm } from "@/components/contact-form";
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
        <ContactForm />
        <div className="contact-cta">
          <DirectButton />
          <p className="contact-fone">
            <a href={`https://wa.me/${WHATSAPP_NUMERO}`} target="_blank" rel="noopener noreferrer">
              {content.ui.telefone}
            </a>
            <br />
            <a href={`mailto:${content.ui.email}`}>{content.ui.email}</a>
          </p>
        </div>
      </Section>
    </>
  );
}
