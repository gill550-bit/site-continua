import { Icon, type IconKey } from "@/components/sections";
import servicoEletrica from "@/assets/servico-eletrica-960x720.webp";
import servicoHidraulica from "@/assets/servico-hidraulica-960x720.webp";
import servicoPintura from "@/assets/servico-pintura-960x720.webp";
import servicoCivil from "@/assets/servico-civil-960x720.webp";
import servicoGesso from "@/assets/servico-gesso-960x720.webp";
import servicoDemais from "@/assets/servico-demais-960x720.webp";

interface Service {
  key: string;
  label: string;
  icon: IconKey;
}

export function ServicesVisual({ items }: { items: readonly Service[] }) {
  const serviceImages: Record<string, string> = {
    eletrica: servicoEletrica,
    hidraulica: servicoHidraulica,
    pintura: servicoPintura,
    "civil-alvenaria": servicoCivil,
    "gesso-acabamentos": servicoGesso,
    "demais-servicos": servicoDemais,
  };

  return (
    <ul className="service-grid-visual">
      {items.map((i) => {
        const image = serviceImages[i.key];
        return (
          <li key={i.key} className="service-card-visual">
            <div className="service-image-wrapper">
              {image && (
                <>
                  <img
                    src={image}
                    alt={i.label}
                    width={320}
                    height={240}
                    loading="lazy"
                    className="service-image"
                  />
                  <div className="service-overlay">
                    <Icon name={i.icon} size={20} />
                    <h3>{i.label}</h3>
                  </div>
                </>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
