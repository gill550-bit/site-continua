import { Icon } from "@/components/sections";
import type { IconKey } from "@/content";
import sintomaCausa from "@/assets/sintoma-x-causa-1080x1350.webp";
import sintomaCausaP from "@/assets/sintoma-x-causa-720w.webp";

interface SupplierItem {
  icon: IconKey;
  title: string;
  text: string;
}

export function SuppliersBlock({ items }: { items: readonly SupplierItem[] }) {
  return (
    <div className="suppliers-grid">
      <div className="suppliers-cards">
        {items.map((item, idx) => (
          <div key={idx} className="supplier-card">
            <span className="supplier-number">{String(idx + 1).padStart(2, "0")}</span>
            <span className="supplier-icon">
              <Icon name={item.icon} size={32} />
            </span>
            <div className="supplier-body">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="suppliers-image">
        <img
          src={sintomaCausa}
          srcSet={`${sintomaCausaP} 720w, ${sintomaCausa} 1080w`}
          sizes="400px"
          alt="Ilustração que compara o sintoma de um problema no imóvel com a causa por trás dele"
          width={400}
          height={530}
          loading="lazy"
          decoding="async"
          className="cause-image"
        />
      </div>
    </div>
  );
}
