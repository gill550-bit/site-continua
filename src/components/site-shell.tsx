import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  CNPJ,
  content,
  EMAIL_CONTATO,
  INSTAGRAM_USUARIO,
  WHATSAPP_NUMERO,
  getInstagramUrl,
  isPlaceholder,
} from "@/content";
import { ContactContext } from "@/components/contact-context";
import { SafetyNotice } from "@/components/sections";
import { WhatsappButton } from "@/components/whatsapp";
import { DirectButton } from "@/components/direct";
import { CookieBanner } from "@/components/cookie-banner";
import logoHorizontal from "@/assets/logo-horizontal.png";
import logoHorizontalBranco from "@/assets/logo-horizontal-branco.png";

/** Logo para fundo claro (padrão) ou para fundo escuro (`branco`). */
export function Brand({ branco = false }: { branco?: boolean }) {
  return (
    <Link to="/" className="brand" aria-label={content.brand}>
      <img src={branco ? logoHorizontalBranco : logoHorizontal} alt={content.brand} />
    </Link>
  );
}

/** Linha de contato no rodapé: link real se configurado, texto visível do placeholder se não. */
function ContactLine({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href: string | null;
}) {
  return (
    <span>
      {label}: {href && !isPlaceholder(value) ? <a href={href}>{value}</a> : value}
    </span>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  const [contact, setContact] = useState(false);
  const closeMenu = () => setMenu(false);
  const igUrl = getInstagramUrl();
  const year = new Date().getFullYear();

  return (
    <ContactContext.Provider value={() => setContact(true)}>
      <a href="#conteudo" className="skip-link">
        {content.ui.skip}
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label={content.ui.nav}>
            {content.nav.map((item) => (
              <Link key={item.to} to={item.to} activeProps={{ className: "is-active" }}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <DirectButton className="header-cta" />
            <Button
              variant="ghost"
              size="icon"
              className="menu-toggle"
              aria-label={menu ? content.ui.menuClose : content.ui.menuOpen}
              aria-expanded={menu}
              aria-controls="menu-mobile"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menu && (
          <nav id="menu-mobile" className="mobile-nav" aria-label={content.ui.nav}>
            {content.nav.map((item) => (
              <Link key={item.to} to={item.to} onClick={closeMenu}>
                {item.label}
                <ArrowUpRight size={16} />
              </Link>
            ))}
            <div className="mobile-nav-cta">
              <DirectButton onDone={closeMenu} />
            </div>
          </nav>
        )}
      </header>

      <main id="conteudo" tabIndex={-1}>
        {children}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Brand branco />
            <p>{content.slogan}</p>
            <span>{content.service}</span>
            {CNPJ && <span> · CNPJ {CNPJ}</span>}
          </div>
          <div className="footer-contact-col">
            <h2>{content.ui.footerContact}</h2>
            <div className="footer-contact">
              <ContactLine
                label={content.ui.contactInstagram}
                value={INSTAGRAM_USUARIO}
                href={igUrl}
              />
              <span className="footer-place">
                <MapPin size={16} aria-hidden="true" />
                {content.region}
              </span>
            </div>
            <nav className="footer-mini" aria-label={content.ui.footerNav}>
              {content.footerLinks.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div className="footer-safety">
          <SafetyNotice />
        </div>
        <div className="footer-bottom-wrap">
          <div className="footer-bottom">
            <span>
              © {year} {content.ui.copyright}
            </span>
          </div>
        </div>
      </footer>

      <WhatsappButton floating />
      <CookieBanner />

      <Dialog open={contact} onOpenChange={setContact}>
        <DialogContent>
          <DialogTitle>{content.ui.contactTitle}</DialogTitle>
          <DialogDescription>{content.ui.contactPending}</DialogDescription>
          <dl className="contact-details">
            <dt>{content.ui.contactInstagram}</dt>
            <dd>{INSTAGRAM_USUARIO}</dd>
            <dt>{content.ui.contactNumber}</dt>
            <dd>{WHATSAPP_NUMERO}</dd>
            <dt>{content.ui.contactEmail}</dt>
            <dd>{EMAIL_CONTATO}</dd>
          </dl>
        </DialogContent>
      </Dialog>
    </ContactContext.Provider>
  );
}
