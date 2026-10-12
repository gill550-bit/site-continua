import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Building2, BriefcaseBusiness, MapPin, CircleCheck } from 'lucide-react';
import simbolo from '@/assets/simbolo.png.asset.json';
import { content, pageHead } from '@/content';
import { Button } from '@/components/ui/button';
import { HomeWhatsapp } from '@/components/site-shell';
import condominiumImage from '@/assets/condominio.jpg';
export const Route = createFileRoute('/')({ head: () => pageHead('/'), component: Index });
function Index() {
  return <>
    <section className="home-hero"><img className="hero-image" src={condominiumImage} alt={content.home.photoAlt} width={1536} height={1024} fetchPriority="high"/><div className="hero-overlay"/><div className="hero-inner"><p className="eyebrow">{content.slogan}</p><h1>{content.home.headingLines.map((line, index) => <span key={line} className={index > 1 ? 'heading-highlight' : 'heading-line'}>{line}{index < 3 && <><br/><span className="sr-only"> </span></>}</span>)}</h1><div className="hero-actions"><Button asChild variant="hero" size="cta"><Link to="/check-up">{content.home.primary}<ArrowUpRight/></Link></Button><HomeWhatsapp/></div><p className="microcopy"><CircleCheck size={14}/>{content.home.micro}</p><div className="hero-location"><MapPin size={14}/>{content.region}</div></div><div className="hero-photo-caption">{content.home.photoLabel}</div></section>
    <section className="audience"><p className="section-eyebrow">{content.home.audienceLabel}</p><div className="audience-heading"><h2>{content.home.audienceTitle}</h2><img src={simbolo.url} alt="" className="audience-marker" /></div><div className="audience-grid"><Link className="audience-card" to="/condominios"><Building2 size={31}/><div><h3>{content.pages['/condominios'].title}</h3><p>{content.home.condoText}</p></div><ArrowUpRight size={21}/></Link><Link className="audience-card" to="/empresas"><BriefcaseBusiness size={30}/><div><h3>{content.pages['/empresas'].title}</h3><p>{content.home.businessText}</p></div><ArrowUpRight size={21}/></Link></div></section>
  </>;
}
