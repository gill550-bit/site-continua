import { useState, type ReactNode } from "react";
import { MotionRoot } from "@/components/motion-root";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, Instagram, Linkedin, Menu, UserRound, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AREA_CLIENTE, CNPJ, content, REDES_SOCIAIS, WHATSAPP_NUMERO } from "@/content";
import { SafetyNotice } from "@/components/sections";
import { CookieBanner } from "@/components/cookie-banner";
import { WhatsappButton } from "@/components/whatsapp";
import logoHorizontal from "@/assets/logo-horizontal.png";
import logoHorizontalBranco from "@/assets/logo-horizontal-branco.png";

/** Logo para fundo claro (padrão) ou para fundo escuro (`branco`). */
export function Brand({ branco = false }: { branco?: boolean }) {
  return (
    <Link to="/" className="brand" aria-label={content.brand}>
      <img
        src={branco ? logoHorizontalBranco : logoHorizontal}
        alt={content.brand}
        width={620}
        height={117}
        decoding="async"
      />
    </Link>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  const closeMenu = () => setMenu(false);
  const year = new Date().getFullYear();

  return (
    <>
      <a href="#conteudo" className="skip-link">
        {content.ui.skip}
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label={content.ui.nav}>
            {content.nav.map((item) =>
              item.sub ? (
                <div key={item.to} className="nav-group">
                  <Link to={item.to} activeOptions={{ exact: true }} activeProps={{ className: "is-active" }}>
                    {item.label}
                    <ChevronDown size={14} aria-hidden="true" />
                  </Link>
                  <div className="nav-sub">
                    {item.sub.map((sub) => (
                      <Link key={sub.to} to={sub.to} activeProps={{ className: "is-active" }}>
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={item.to} to={item.to} activeProps={{ className: "is-active" }}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <div className="header-actions">
            {/* Destaque do cabeçalho: Área do cliente. O WhatsApp fica no botão flutuante. */}
            <Button asChild size="cta" className="header-cta">
              <a href={AREA_CLIENTE.url} target="_blank" rel="noopener noreferrer">
                {AREA_CLIENTE.label}
                <UserRound aria-hidden="true" />
              </a>
            </Button>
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
              <div key={item.to} className="mobile-nav-item">
                <Link
                  to={item.to}
                  onClick={closeMenu}
                  activeOptions={{ exact: true }}
                  activeProps={{ className: "is-active" }}
                >
                  {item.label}
                  <ArrowUpRight size={16} />
                </Link>
                {item.sub?.map((sub) => (
                  <Link
                    key={sub.to}
                    to={sub.to}
                    className="mobile-sub"
                    onClick={closeMenu}
                    activeProps={{ className: "is-active" }}
                  >
                    {sub.label}
                    <ArrowUpRight size={16} />
                  </Link>
                ))}
              </div>
            ))}
            <div className="mobile-nav-cta">
              <Button asChild size="cta">
                <a href={AREA_CLIENTE.url} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                  {AREA_CLIENTE.label}
                  <UserRound aria-hidden="true" />
                </a>
              </Button>
            </div>
          </nav>
        )}
      </header>

      <main id="conteudo" tabIndex={-1}>
        {children}
      </main>
      <MotionRoot />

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
            <ul className="footer-social">
              {REDES_SOCIAIS.map((r) => (
                <li key={r.key}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" aria-label={r.label}>
                    {r.key === "instagram" ? (
                      <Instagram size={24} aria-hidden="true" />
                    ) : (
                      <Linkedin size={24} aria-hidden="true" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
            <p className="footer-fone">
              <a
                href={`https://wa.me/${WHATSAPP_NUMERO}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {content.ui.telefone}
              </a>
              <br />
              <a href={`mailto:${content.ui.email}`}>{content.ui.email}</a>
            </p>
            <nav className="footer-mini" aria-label={content.ui.footerNav}>
              <a href={AREA_CLIENTE.url} target="_blank" rel="noopener noreferrer">
                {AREA_CLIENTE.label}
              </a>
              {content.footerLinks.map((item) => (
                <Link key={item.to} to={item.to} activeProps={{ className: "is-active" }}>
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

      {/* Botão flutuante de WhatsApp, em todas as páginas. */}
      <WhatsappButton floating />
      <CookieBanner />
    </>
  );
}
