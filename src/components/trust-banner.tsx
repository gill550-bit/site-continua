import { Icon } from "@/components/sections";
import type { IconKey } from "@/content";
import tecnico from "@/assets/tecnico-atendimento.webp";
import simbolo from "@/assets/simbolo.png";

interface TrustItem {
  icon: IconKey;
  title: string;
  text: string;
}

export function TrustBanner({ items }: { items: readonly TrustItem[] }) {
  return (
    <div className="trust-banner">
      <div
        className="trust-watermark"
        style={{
          backgroundImage: `url(${simbolo})`,
          opacity: 0.06,
        }}
      />

      <div className="trust-inner">
        <div className="trust-image-section">
          <img
            src={tecnico}
            alt="Técnico fazendo atendimento"
            width={400}
            height={480}
            loading="lazy"
            decoding="async"
            className="trust-image"
          />
        </div>

        <div className="trust-content">
          {items.map((item, idx) => (
            <div key={idx} className="trust-item">
              <div className="trust-icon">
                <Icon name={item.icon} size={28} />
              </div>
              <div className="trust-text">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
