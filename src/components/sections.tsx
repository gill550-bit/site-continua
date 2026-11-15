import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Cpu,
  DoorClosed,
  DoorOpen,
  Droplets,
  FileText,
  Hammer,
  Headset,
  Hourglass,
  LifeBuoy,
  Search,
  ShieldCheck,
  Siren,
  Timer,
  Wallet,
  Zap,
  TriangleAlert,
  CircleCheck,
} from "lucide-react";
import { content, type IconKey } from "@/content";
import { Button } from "@/components/ui/button";
import { DirectButton } from "@/components/direct";
import { track } from "@/lib/tracking";

const icons: Record<IconKey, typeof Zap> = {
  headset: Headset,
  siren: Siren,
  files: FileText,
  hourglass: Hourglass,
  door: DoorClosed,
  wallet: Wallet,
  shield: ShieldCheck,
  clock: Timer,
  zap: Zap,
  droplets: Droplets,
  hammer: Hammer,
  doorOpen: DoorOpen,
  building: Building2,
  lifebuoy: LifeBuoy,
  cpu: Cpu,
  search: Search,
};
export function Icon({ name, size = 24 }: { name: IconKey | string; size?: number }) {
  const Cmp = icons[name as IconKey] ?? ShieldCheck;
  return <Cmp size={size} aria-hidden="true" />;
}

/** Faixa de conteúdo. tone: claro (padrão), alt (#E9EEEA) ou dark (verde escuro). */
export function Section({
  tone = "default",
  id,
  children,
  className = "",
}: {
  tone?: "default" | "alt" | "dark";
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`section section-${tone} ${className}`.trim()}>
      <div className="section-inner">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  text,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  as?: "h1" | "h2";
}) {
  return (
    <header className="section-head">
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <Tag>{title}</Tag>
      {text && <p className="section-text">{text}</p>}
    </header>
  );
}

/** Cabeçalho das páginas internas (um H1 por página). */
export function PageHeader({
  h1,
  lead,
  cover,
  children,
}: {
  h1: string;
  lead: string;
  cover?: { src: string; alt: string };
  children?: ReactNode;
}) {
  return (
    <header className={cover ? "page-header has-cover" : "page-header"}>
      {cover && (
        <>
          <img className="ph-cover-img" src={cover.src} alt={cover.alt} width={1600} height={533} />
          <div className="ph-cover-shade" aria-hidden="true" />
        </>
      )}
      <div className="page-header-inner">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          {content.ui.back}
        </Link>
        <p className="eyebrow">{content.slogan}</p>
        <h1>{h1}</h1>
        <p className="page-lead">{lead}</p>
        {children}
      </div>
    </header>
  );
}

export function Seal() {
  return <span className="seal">{content.seal}</span>;
}

export function Notice({
  tone = "info",
  children,
}: {
  tone?: "info" | "safety";
  children: ReactNode;
}) {
  return (
    <div className={`notice notice-${tone}`} role={tone === "safety" ? "note" : undefined}>
      <TriangleAlert size={18} aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}
export const SafetyNotice = () => <Notice tone="safety">{content.safety}</Notice>;
export const LaudoNotice = () => <Notice>{content.laudoAviso}</Notice>;

export function CheckupButton({
  posicao,
  variant = "hero",
  label = content.ui.checkup,
}: {
  posicao: string;
  variant?: "hero" | "default" | "heroOutline";
  label?: string;
}) {
  return (
    <Button asChild variant={variant} size="cta">
      <Link to={content.ctaTo} onClick={() => track("clique_checkup", { posicao })}>
        {label}
        <ArrowUpRight aria-hidden="true" />
      </Link>
    </Button>
  );
}

export function CardGrid({
  items,
  cols = 2,
}: {
  items: readonly { icon: IconKey | string; title: string; text: string }[];
  cols?: 2 | 3 | 4;
}) {
  return (
    <ul className={`card-grid cols-${cols}`}>
      {items.map((it) => (
        <li key={it.title} className="info-card">
          <span className="info-icon">
            <Icon name={it.icon} />
          </span>
          <h3>{it.title}</h3>
          <p>{it.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="check-list">
      {items.map((t) => (
        <li key={t}>
          <CircleCheck size={20} aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function StepList({
  items,
  tone = "default",
}: {
  items: readonly { title: string; text: string }[];
  tone?: "default" | "dark";
}) {
  return (
    <ol className={`step-list step-${tone}`}>
      {items.map((s, i) => (
        <li key={s.title}>
          <span className="step-num">{i + 1}</span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Fecha todas as páginas: o único convite é agendar a visita técnica. */
export function CtaFinal({
  direct = false,
  message,
  label,
  escrever = false,
}: {
  direct?: boolean;
  message?: string;
  label?: string;
  /** Linha "Prefere escrever?" com link para /contato (só na home). */
  escrever?: boolean;
}) {
  const { ctaFinal } = content;
  message = message ?? ctaFinal.message;
  label = label ?? ctaFinal.botao;
  return (
    <section className="cta-final">
      <div className="section-inner">
        <h2>{ctaFinal.title}</h2>
        <p>{ctaFinal.text}</p>
        <div className="cta-actions">
          {direct ? (
            <DirectButton {...(message ? { message } : {})} {...(label ? { label } : {})} />
          ) : (
            <>
              <DirectButton variant="hero" {...(message ? { message } : {})} {...(label ? { label } : {})} />
              <Button asChild variant="heroOutline" size="cta">
                <Link to="/como-funciona">{content.home.secondary}</Link>
              </Button>
            </>
          )}
        </div>
        {escrever && (
          <p className="cta-escrever">
            <Link to="/contato">{ctaFinal.escrever}</Link>
          </p>
        )}
      </div>
    </section>
  );
}
