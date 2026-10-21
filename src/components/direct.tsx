import { Button } from "@/components/ui/button";
import { content, WHATSAPP_NUMERO, getWhatsappUrl, whatsappMessage } from "@/content";
import { useOpenContact } from "@/components/contact-context";
import { WhatsappIcon } from "@/components/whatsapp";
import { track } from "@/lib/tracking";

/**
 * Botão principal de contato: abre o WhatsApp (wa.me) em nova aba.
 * Enquanto o número for placeholder, abre o aviso de contato.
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
  const url = getWhatsappUrl(WHATSAPP_NUMERO, whatsappMessage());
  const inner = (
    <>
      {content.ui.direct}
      <WhatsappIcon />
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
            track("clique_whatsapp", { posicao: "botao" });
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
