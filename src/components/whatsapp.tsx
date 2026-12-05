import { useRouterState } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { content, WHATSAPP_NUMERO, getWhatsappUrl, whatsappMessage } from "@/content";
import { useOpenContact } from "@/components/contact-context";
import { track } from "@/lib/tracking";

export function WhatsappIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M20.5 11.7a8.6 8.6 0 0 1-12.8 7.5L3 20.5l1.3-4.6A8.6 8.6 0 1 1 20.5 11.7Z" />
      <path d="M8 7.5c-.7.2-1 1-.8 1.9.5 2.8 3.8 6 6.5 6.4 1 .1 1.8-.4 2-1.2l-2.4-1.3-.9 1c-1.3-.6-2.8-2-3.4-3.3l.9-1L8.8 7.5Z" />
    </svg>
  );
}

/** Página atual (para a mensagem do WhatsApp dizer de onde o visitante veio), sem o "CONTÍNUA |" do título. */
function usePageTitle(): string | undefined {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname === "/") return undefined;
  const title = (content.pages as Record<string, { title: string }>)[pathname]?.title;
  return title?.split("|").pop()?.trim() || undefined;
}

type WhatsappButtonProps = {
  floating?: boolean;
  variant?: "heroOutline" | "outlineLight";
  /** Mensagem pronta. Se omitida, usa a mensagem padrão com a página de origem. */
  message?: string;
  label?: string;
};

/**
 * Enquanto o número for placeholder, não existe link: o botão abre o aviso de contato.
 * Com número válido, abre o wa.me com a página de origem na mensagem.
 */
export function WhatsappButton({
  floating = false,
  variant = "heroOutline",
  message,
  label,
}: WhatsappButtonProps) {
  const openContact = useOpenContact();
  const pageTitle = usePageTitle();
  const url = getWhatsappUrl(WHATSAPP_NUMERO, message ?? whatsappMessage(pageTitle));
  const text = label ?? content.home.secondary;
  const accessible = floating ? content.ui.contactTitle : text;
  const kind = floating ? "whatsapp" : variant;
  const size = floating ? "icon" : "cta";
  const className = floating ? "whatsapp-float" : undefined;
  const inner = (
    <>
      <WhatsappIcon />
      {!floating && text}
    </>
  );
  if (url) {
    return (
      <Button asChild variant={kind} size={size} className={className}>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={accessible}
          onClick={() =>
            track("clique_whatsapp", {
              posicao: floating ? "flutuante" : "botao",
              botao: floating ? "WhatsApp flutuante" : text,
            })
          }
        >
          {inner}
        </a>
      </Button>
    );
  }
  return (
    <Button
      variant={kind}
      size={size}
      className={className}
      onClick={openContact}
      aria-label={accessible}
    >
      {inner}
    </Button>
  );
}

export function HomeWhatsapp() {
  return <WhatsappButton />;
}
