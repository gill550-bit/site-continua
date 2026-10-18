import { Clipboard, FileText, CheckCircle } from "lucide-react";

export function Timeline({ items }: { items: readonly { title: string; text: string }[] }) {
  const iconComponents = [Clipboard, FileText, CheckCircle];

  return (
    <div className="timeline-container">
      <div className="timeline-desktop">
        {items.map((item, i) => {
          const IconComponent = iconComponents[i];
          return (
            <div key={i} className="timeline-item">
              <div className="timeline-number">{String(i + 1).padStart(2, "0")}</div>
              {i < items.length - 1 && <div className="timeline-line" />}
              <div className="timeline-content">
                <div className="timeline-icon">{IconComponent && <IconComponent size={24} />}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="timeline-mobile">
        {items.map((item, i) => (
          <div key={i} className="timeline-item-mobile">
            <div className="timeline-number-mobile">{String(i + 1).padStart(2, "0")}</div>
            <div className="timeline-content-mobile">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
