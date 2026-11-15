import servicoEletrica from "@/assets/servico-eletrica-960x720.webp";
import servicoEletricaP from "@/assets/servico-eletrica-640w.webp";
import servicoHidraulica from "@/assets/servico-hidraulica-960x720.webp";
import servicoHidraulicaP from "@/assets/servico-hidraulica-640w.webp";
import servicoPintura from "@/assets/servico-pintura-960x720.webp";
import servicoPinturaP from "@/assets/servico-pintura-640w.webp";
import servicoCivil from "@/assets/servico-civil-960x720.webp";
import servicoCivilP from "@/assets/servico-civil-640w.webp";
import servicoGesso from "@/assets/servico-gesso-960x720.webp";
import servicoGessoP from "@/assets/servico-gesso-640w.webp";
import servicoDemais from "@/assets/servico-demais-960x720.webp";
import servicoDemaisP from "@/assets/servico-demais-640w.webp";
import iconEletrica from "@/assets/icons/eletrica.svg";
import iconHidraulica from "@/assets/icons/hidraulica.svg";
import iconPintura from "@/assets/icons/pintura.svg";
import iconCivil from "@/assets/icons/civil-alvenaria.svg";
import iconGesso from "@/assets/icons/gesso-acabamentos.svg";
import iconDemais from "@/assets/icons/demais-servicos.svg";

interface Service {
  alt: string;
  key: string;
  label: string;
}

/** Foto 4:3 e ícone próprio de cada serviço. */
const media: Record<string, { photo: string; small: string; icon: string }> = {
  eletrica: { photo: servicoEletrica, small: servicoEletricaP, icon: iconEletrica },
  hidraulica: { photo: servicoHidraulica, small: servicoHidraulicaP, icon: iconHidraulica },
  pintura: { photo: servicoPintura, small: servicoPinturaP, icon: iconPintura },
  "civil-alvenaria": { photo: servicoCivil, small: servicoCivilP, icon: iconCivil },
  "gesso-acabamentos": { photo: servicoGesso, small: servicoGessoP, icon: iconGesso },
  "demais-servicos": { photo: servicoDemais, small: servicoDemaisP, icon: iconDemais },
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
              srcSet={`${m.small} 640w, ${m.photo} 960w`}
              sizes="(max-width: 640px) 50vw, 400px"
              alt={i.alt}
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
