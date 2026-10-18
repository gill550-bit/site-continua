import { AlertCircle, CheckCircle2 } from "lucide-react";

export function HealthCard() {
  const items = [
    { system: "Elétrica", status: "Regular" as const },
    { system: "Hidráulica", status: "Atenção" as const },
    { system: "Pintura", status: "Prioritário" as const },
  ];

  const statusColors: Record<
    "Regular" | "Atenção" | "Prioritário",
    { bg: string; text: string; icon: string }
  > = {
    Regular: { bg: "bg-emerald-100", text: "text-emerald-700", icon: "✓" },
    Atenção: { bg: "bg-yellow-100", text: "text-yellow-700", icon: "!" },
    Prioritário: {
      bg: "bg-red-100",
      text: "text-red-700",
      icon: "⚠",
    },
  };

  return (
    <div className="health-card">
      <div className="health-header">
        <div className="health-dots">
          <span />
          <span />
          <span />
        </div>
        <h3>Relatório de Saúde do Imóvel</h3>
      </div>
      <div className="health-items">
        {items.map((item) => (
          <div key={item.system} className="health-item">
            <span
              className={`health-badge ${statusColors[item.status].bg} ${statusColors[item.status].text}`}
            >
              {statusColors[item.status].icon}
            </span>
            <span className="health-system">{item.system}</span>
            <span className={`health-status ${statusColors[item.status].text}`}>{item.status}</span>
          </div>
        ))}
      </div>
      <div className="health-note">Exemplo ilustrativo</div>
    </div>
  );
}
