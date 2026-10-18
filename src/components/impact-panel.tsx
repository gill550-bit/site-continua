"use client";

import { useEffect, useRef, useState } from "react";
import { TrendingUp } from "lucide-react";

interface ImpactMetric {
  label: string;
  valor: string;
  delta?: string | undefined;
  status?: string;
}

export function ImpactPanel({ metrics }: { metrics: readonly ImpactMetric[] }) {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedValues, setAnimatedValues] = useState<Record<number, boolean>>({});
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 },
    );

    if (panelRef.current) {
      observer.observe(panelRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (isVisible) {
      metrics.forEach((_, idx) => {
        const timer = setTimeout(() => {
          setAnimatedValues((prev) => ({ ...prev, [idx]: true }));
        }, idx * 200);
        return () => clearTimeout(timer);
      });
    }
  }, [isVisible, metrics]);

  return (
    <div ref={panelRef} className="impact-panel">
      <div className="impact-header">
        <div className="impact-dots">
          <span />
          <span />
          <span />
        </div>
        <h3>Painel de Impacto · mês de exemplo</h3>
      </div>

      <div className="impact-metrics">
        {metrics.map((metric, idx) => (
          <div
            key={metric.label}
            className={`impact-metric ${animatedValues[idx] ? "animate-in" : ""}`}
          >
            <div className="metric-chart">
              <div className="metric-bar">
                <div className="bar-fill" style={{ height: animatedValues[idx] ? "60%" : "0%" }} />
              </div>
            </div>
            <div className="metric-content">
              <p className="metric-label">{metric.label}</p>
              <div className="metric-value-group">
                <span className="metric-value">{metric.valor}</span>
                {metric.status && (
                  <span className={`metric-badge badge-${metric.status.toLowerCase()}`}>
                    {metric.status}
                  </span>
                )}
              </div>
              {metric.delta && <p className="metric-delta">{metric.delta}</p>}
            </div>
          </div>
        ))}
      </div>

      <div className="impact-note">Exemplo ilustrativo – dados fictícios</div>
    </div>
  );
}
