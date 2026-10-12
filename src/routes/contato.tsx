import { createFileRoute } from "@tanstack/react-router";
import {
  content,
  EMAIL_CONTATO,
  getWhatsappUrl,
  isPlaceholder,
  pageHead,
  WHATSAPP_NUMERO,
} from "@/content";
import { PageHeader, Section } from "@/components/sections";
import { ContactForm } from "@/components/contact-form";

export const Route = createFileRoute("/contato")({
  head: () => pageHead("/contato"),
  component: Page,
});

function Page() {
  const c = content.contato;
  const wa = getWhatsappUrl();
  return (
    <>
      <PageHeader h1={c.h1} lead={c.lead} />
      <Section>
        <div className="contact-layout">
          <ContactForm />
          <div className="contact-side">
            <div className="side-card">
              <p className="side-label">{c.laterais.whatsapp}</p>
              <p>{wa ? <a href={wa}>{WHATSAPP_NUMERO}</a> : WHATSAPP_NUMERO}</p>
            </div>
            <div className="side-card">
              <p className="side-label">{c.laterais.email}</p>
              <p>
                {isPlaceholder(EMAIL_CONTATO) ? (
                  EMAIL_CONTATO
                ) : (
                  <a href={`mailto:${EMAIL_CONTATO}`}>{EMAIL_CONTATO}</a>
                )}
              </p>
            </div>
            <div className="side-card">
              <p className="side-label">{c.laterais.regiao}</p>
              <p>{content.region}</p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
