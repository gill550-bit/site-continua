import { Icon } from "@/components/sections";
import type { IconKey } from "@/content";
import servicoEletrica from "@/assets/servico-eletrica-960x720.webp";
import servicoHidraulica from "@/assets/servico-hidraulica-960x720.webp";
import servicoPintura from "@/assets/servico-pintura-960x720.webp";
import servicoCivil from "@/assets/servico-civil-960x720.webp";

interface Service {
  key: string;
  label: string;
  icon?: IconKey;
  image?: string;
}

export function ServicesVisual({ items }: { items: readonly Service[] }) {
  const serviceImages: Record<string, string> = {
    eletrica: servicoEletrica,
    hidraulica: servicoHidraulica,
    pintura: servicoPintura,
    "civil-alvenaria": servicoCivil,
  };

  const largeServices = items.filter((i) => serviceImages[i.key]);
  const smallServices = items.filter((i) => !serviceImages[i.key]);

  return (
    <ul className="service-grid-visual">
      {largeServices.map((i) => (
        <li key={i.key} className="service-card-visual">
          <div className="service-image-wrapper">
            <img
              src={serviceImages[i.key]}
              alt={i.label}
              width={320}
              height={240}
              loading="lazy"
              className="service-image"
            />
            <div className="service-overlay">
              <Icon name={i.icon ?? i.key} size={24} />
              <h3>{i.label}</h3>
            </div>
          </div>
        </li>
      ))}

      {smallServices.map((i) => (
        <li key={i.key} className="service-card-small">
          <span className="service-icon">
            <Icon name={i.icon ?? i.key} size={32} />
          </span>
          <span className="service-label">{i.label}</span>
        </li>
      ))}
    </ul>
  );
}
