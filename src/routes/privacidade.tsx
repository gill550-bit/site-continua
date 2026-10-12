import { createFileRoute } from "@tanstack/react-router";
import { content, isPlaceholder, pageHead } from "@/content";
import { PageHeader, Section } from "@/components/sections";

export const Route = createFileRoute("/privacidade")({
  head: () => pageHead("/privacidade"),
  component: Page,
});

function Page() {
  const p = content.privacidade;
  return (
    <>
      <PageHeader h1={p.h1} lead={p.lead} />
      <Section>
        <div className="legal">
          {p.secoes.map((s, i) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              <p>
                {s.text}
                {i === p.secoes.length - 1 && (
                  <>
                    {" "}
                    {isPlaceholder(p.encarregado) ? (
                      p.encarregado
                    ) : (
                      <a href={`mailto:${p.encarregado}`}>{p.encarregado}</a>
                    )}
                    .
                  </>
                )}
              </p>
            </section>
          ))}
          <p className="prose-note legal-contact">{p.atualizacao}</p>
        </div>
      </Section>
    </>
  );
}
