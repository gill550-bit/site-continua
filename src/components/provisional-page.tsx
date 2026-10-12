import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { content, EMAIL_CONTATO, WHATSAPP_NUMERO, type PagePath } from '@/content';
import { Button } from '@/components/ui/button';
export function ProvisionalPage({ path }: { path: PagePath }) {
  const page = content.pages[path];
  return <section className="provisional-page"><div className="page-inner"><Link to="/" className="back-link"><ArrowLeft size={16}/>{content.ui.back}</Link><p className="eyebrow">{content.slogan}</p><h1>{page.title}</h1><p className="provisional-text">{page.text}</p>{path === '/contato' && <dl className="contact-details"><dt>{content.ui.contactNumber}</dt><dd>{WHATSAPP_NUMERO}</dd><dt>{content.ui.contactEmail}</dt><dd>{EMAIL_CONTATO}</dd></dl>}{path !== '/check-up' && path !== '/privacidade' && <Button asChild size="cta"><Link to="/check-up">{content.ui.checkup}<ArrowUpRight/></Link></Button>}</div></section>;
}
