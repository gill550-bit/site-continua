import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { content, getInstagramDmUrl } from "@/content";
import { useOpenContact } from "@/components/contact-context";
import { track } from "@/lib/tracking";

/**
 * "Chamar no Direct": abre a conversa do Instagram. Enquanto o usuário for placeholder,
 * não existe link: o botão abre o aviso de contato.
 */
export function DirectButton({
  className,
  onDone,
  variant = "default",
}: {
  className?: string;
  onDone?: () => void;
  variant?: "default" | "hero";
}) {
  const openContact = useOpenContact();
  const url = getInstagramDmUrl();
  const inner = (
    <>
      {content.ui.direct}
      <Instagram aria-hidden="true" />
    </>
  );
  if (url) {
    return (
      <Button asChild variant={variant} size="cta" className={className}>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            track("clique_direct");
            onDone?.();
          }}
        >
          {inner}
        </a>
      </Button>
    );
  }
  return (
    <Button
      variant={variant}
      size="cta"
      className={className}
      onClick={() => {
        openContact();
        onDone?.();
      }}
    >
      {inner}
    </Button>
  );
}
