import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { DirectButton } from "@/components/direct";
import { content } from "@/content";
import perfilCondominio from "@/assets/perfil-condominio-960x640.webp";
import perfilAdministradora from "@/assets/perfil-administradora-960x640.webp";
import perfilEmpresa from "@/assets/perfil-empresa-960x640.webp";
import perfilCondominioP from "@/assets/perfil-condominio-640w.webp";
import perfilAdministradoraP from "@/assets/perfil-administradora-640w.webp";
import perfilEmpresaP from "@/assets/perfil-empresa-640w.webp";

const imagens: Record<string, string> = {
  condominio: perfilCondominio,
  administradora: perfilAdministradora,
  empresa: perfilEmpresa,
};

const pequenas: Record<string, string> = {
  condominio: perfilCondominioP,
  administradora: perfilAdministradoraP,
  empresa: perfilEmpresaP,
};

/** "Para quem é": três perfis, uma frase sobre o problema de cada um e um botão de WhatsApp. */
export function ParaQuemE() {
  const t = content.home.paraQuem;
  return (
    <ul className="plan-grid plan-grid-new plan-grid-3">
      {t.itens.map((p) => (
        <li key={p.key} className="plan-card plan-card-new">
          <img
            className="plan-card-img"
            src={imagens[p.key]}
            srcSet={`${pequenas[p.key]} 640w, ${imagens[p.key]} 960w`}
            sizes="(max-width: 700px) 100vw, 380px"
            alt={p.alt}
            width={960}
            height={640}
            loading="lazy"
            decoding="async"
          />
          <div className="plan-card-body">
            <h3>{p.title}</h3>
            <p className="plan-description">{p.text}</p>
            <Link to={p.link.to} className="section-link">
              {p.link.label}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <div className="plan-cta">
              <DirectButton message={p.message} label={p.botao} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
