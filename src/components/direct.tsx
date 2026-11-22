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
  message,
  label,
  botao,
  posicao = "botao",
}: {
  className?: string;
  onDone?: () => void;
  variant?: "default" | "hero";
  /** Mensagem pronta do WhatsApp. Se omitida, usa a mensagem padrão. */
  message?: string;
  /** Texto do botão. Se omitido, usa o padrão do site. */
  label?: string;
  /** Nome do botão no evento clique_whatsapp, quando difere do texto visível. */
  botao?: string;
  /** Posição no evento clique_whatsapp. Padrão: "botao". */
  posicao?: string;
}) {
  const openContact = useOpenContact();
  const url = getWhatsappUrl(WHATSAPP_NUMERO, message ?? whatsappMessage());
  const inner = (
    <>
      {label ?? content.ui.direct}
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
            track("clique_whatsapp", { posicao, botao: botao ?? label ?? content.ui.direct });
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
