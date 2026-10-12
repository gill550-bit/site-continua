import { createContext, useContext, useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Menu, X, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { content, EMAIL_CONTATO, WHATSAPP_NUMERO, getWhatsappUrl } from '@/content';
import logoHorizontal from '@/assets/logo-horizontal.png.asset.json';
import logoHorizontalBranco from '@/assets/logo-horizontal-branco.png.asset.json';

export function Brand({ branco = false }: { branco?: boolean }) {
  return <Link to="/" className="brand" aria-label={content.brand}><img src={branco ? logoHorizontalBranco.url : logoHorizontal.url} alt={content.brand} width={1640} height={300} /></Link>;
}
export function WhatsappIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20.5 11.7a8.6 8.6 0 0 1-12.8 7.5L3 20.5l1.3-4.6A8.6 8.6 0 1 1 20.5 11.7Z"/><path d="M8 7.5c-.7.2-1 1-.8 1.9.5 2.8 3.8 6 6.5 6.4 1 .1 1.8-.4 2-1.2l-2.4-1.3-.9 1c-1.3-.6-2.8-2-3.4-3.3l.9-1L8.8 7.5Z"/></svg>;
}
export function WhatsappButton({ floating = false, onClick }: { floating?: boolean; onClick: () => void }) {
  const url = getWhatsappUrl();
  const classes = floating ? 'whatsapp-float' : '';
  if (url) return <Button asChild variant={floating ? 'whatsapp' : 'heroOutline'} size={floating ? 'icon' : 'cta'} className={classes}><a href={url} target="_blank" rel="noopener noreferrer" aria-label={content.ui.whatsapp}><WhatsappIcon />{!floating && content.home.secondary}</a></Button>;
  return <Button variant={floating ? 'whatsapp' : 'heroOutline'} size={floating ? 'icon' : 'cta'} className={classes} onClick={onClick} aria-label={content.ui.whatsapp}><WhatsappIcon />{!floating && content.home.secondary}</Button>;
}
const ContactContext = createContext<() => void>(() => {});
export function HomeWhatsapp() { const openContact = useContext(ContactContext); return <WhatsappButton onClick={openContact} />; }
export function SiteShell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  const [contact, setContact] = useState(false);
  return <ContactContext.Provider value={() => setContact(true)}>
    <header className="site-header"><div className="header-inner"><Brand /><nav className="desktop-nav" aria-label={content.ui.nav}>{content.nav.map(item => <Link key={item.to} to={item.to} activeProps={{ className: 'is-active' }}>{item.label}</Link>)}</nav><div className="header-actions"><Button asChild size="cta"><Link to="/check-up">{content.ui.checkup}<ArrowUpRight /></Link></Button><Button variant="ghost" size="icon" className="menu-toggle" aria-label={menu ? content.ui.menuClose : content.ui.menuOpen} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</Button></div></div>{menu && <nav className="mobile-nav" aria-label={content.ui.nav}>{content.nav.map(item => <Link key={item.to} to={item.to} onClick={() => setMenu(false)}>{item.label}<ArrowUpRight size={16}/></Link>)}</nav>}</header>
    <main>{children}</main>
    <footer className="site-footer"><div className="footer-inner"><div className="footer-brand"><Brand branco /><p>{content.slogan}</p><span>{content.service}</span></div><div className="footer-links"><h2>{content.ui.footerLinks}</h2><nav aria-label={content.ui.footerNav}>{content.footerLinks.map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}</nav></div><div className="footer-region"><h2>{content.regionLabel}</h2><p><MapPin size={18}/>{content.region}</p><Button asChild variant="heroOutline" size="cta"><Link to="/check-up">{content.ui.checkup}<ArrowUpRight/></Link></Button></div></div><div className="footer-bottom"><span>{content.ui.copyright}</span><Link to="/privacidade">{content.pages['/privacidade'].title}</Link></div></footer>
    <WhatsappButton floating onClick={() => setContact(true)} />
    <Dialog open={contact} onOpenChange={setContact}><DialogContent><DialogTitle>{content.ui.contactTitle}</DialogTitle><DialogDescription>{content.ui.contactPending}</DialogDescription><dl className="contact-details"><dt>{content.ui.contactNumber}</dt><dd>{WHATSAPP_NUMERO}</dd><dt>{content.ui.contactEmail}</dt><dd>{EMAIL_CONTATO}</dd></dl></DialogContent></Dialog>
  </ContactContext.Provider>;
}
