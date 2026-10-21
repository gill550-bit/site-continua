import { DirectButton } from "@/components/direct";
import { content } from "@/content";
import perfilCondominio from "@/assets/perfil-condominio-960x640.webp";
import perfilAdministradora from "@/assets/perfil-administradora-960x640.webp";
import perfilEmpresa from "@/assets/perfil-empresa-960x640.webp";

const imagens: Record<string, string> = {
  condominio: perfilCondominio,
  administradora: perfilAdministradora,
  empresa: perfilEmpresa,
};

/** "Para quem é": três perfis, uma frase sobre o problema de cada um e um botão de WhatsApp. */
export function ParaQuemE() {
  const t = content.comoFunciona.paraQuem;
  return (
    <ul className="plan-grid plan-grid-new plan-grid-3">
      {t.itens.map((p) => (
        <li key={p.key} className="plan-card plan-card-new">
          <img
            className="plan-card-img"
            src={imagens[p.key]}
            alt={p.alt}
            width={960}
            height={640}
            loading="lazy"
          />
          <div className="plan-card-body">
            <h3>{p.title}</h3>
            <p className="plan-description">{p.text}</p>
            <div className="plan-cta">
              <DirectButton message={p.message} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
