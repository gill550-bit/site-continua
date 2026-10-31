import servicoEletrica from "@/assets/servico-eletrica-960x720.webp";
import servicoHidraulica from "@/assets/servico-hidraulica-960x720.webp";
import servicoPintura from "@/assets/servico-pintura-960x720.webp";
import servicoCivil from "@/assets/servico-civil-960x720.webp";
import servicoGesso from "@/assets/servico-gesso-960x720.webp";
import servicoDemais from "@/assets/servico-demais-960x720.webp";
import iconEletrica from "@/assets/icons/eletrica.svg";
import iconHidraulica from "@/assets/icons/hidraulica.svg";
import iconPintura from "@/assets/icons/pintura.svg";
import iconCivil from "@/assets/icons/civil-alvenaria.svg";
import iconGesso from "@/assets/icons/gesso-acabamentos.svg";
import iconDemais from "@/assets/icons/demais-servicos.svg";

interface Service {
  key: string;
  label: string;
}

/** Foto 4:3 e ícone próprio de cada serviço. */
const media: Record<string, { photo: string; icon: string }> = {
  eletrica: { photo: servicoEletrica, icon: iconEletrica },
  hidraulica: { photo: servicoHidraulica, icon: iconHidraulica },
  pintura: { photo: servicoPintura, icon: iconPintura },
  "civil-alvenaria": { photo: servicoCivil, icon: iconCivil },
  "gesso-acabamentos": { photo: servicoGesso, icon: iconGesso },
  "demais-servicos": { photo: servicoDemais, icon: iconDemais },
};

export function ServicesVisual({ items }: { items: readonly Service[] }) {
  return (
    <ul className="service-grid-visual">
      {items.map((i) => {
        const m = media[i.key];
        if (!m) return null;
        return (
          <li key={i.key} className="service-card-visual">
            <img
              src={m.photo}
              alt={i.label}
              width={960}
              height={720}
              loading="lazy"
              decoding="async"
              className="service-image"
            />
            <span className="service-chip">
              <img
                src={m.icon}
                alt=""
                aria-hidden="true"
                width={22}
                height={22}
                loading="lazy"
                decoding="async"
              />
            </span>
            <div className="service-overlay">
              <h3>{i.label}</h3>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
