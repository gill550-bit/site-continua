import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { content } from "@/content";
import { Button } from "@/components/ui/button";
import { getConsent, loadScripts, setConsent, trackingConfigured } from "@/lib/tracking";

/** Só existe se houver ID de rastreamento. Aceitar e Recusar têm o mesmo destaque. */
export function CookieBanner() {
  const [aberto, setAberto] = useState(false);
  useEffect(() => {
    if (!trackingConfigured()) return;
    const atual = getConsent();
    if (atual === null) setAberto(true);
    else loadScripts();
  }, []);
  if (!aberto) return null;
  const c = content.ui.cookies;
  const escolher = (v: "granted" | "denied") => {
    setConsent(v);
    setAberto(false);
  };
  return (
    <div className="cookie-banner" role="region" aria-label="Cookies">
      <p>
        {c.texto} <Link to="/privacidade">{c.politica}</Link>
      </p>
      <div>
        <Button variant="outline" size="cta" className="cookie-recusar" onClick={() => escolher("denied")}>
          {c.recusar}
        </Button>
        <Button variant="hero" size="cta" onClick={() => escolher("granted")}>
          {c.aceitar}
        </Button>
      </div>
    </div>
  );
}
