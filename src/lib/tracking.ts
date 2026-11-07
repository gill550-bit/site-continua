import { GA4_ID, META_PIXEL_ID, METRICOOL_HASH } from "@/content";

const CONSENT_KEY = "continua-consent";
const UTM_KEY = "continua-utm";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;
export type Consent = "granted" | "denied" | null;

let memoryUtm: Utm = {};
let memoryConsent: Consent = null;

export const trackingConfigured = () => Boolean(GA4_ID || META_PIXEL_ID || METRICOOL_HASH);

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* navegação privada: segue em memória */
  }
}

/** Guarda as UTMs da primeira visita (não sobrescreve). */
export function captureUtm(
  search: string = typeof window === "undefined" ? "" : window.location.search,
) {
  const params = new URLSearchParams(search);
  const found: Utm = {};
  UTM_KEYS.forEach((k) => {
    const v = params.get(k);
    if (v) found[k] = v.slice(0, 120);
  });
  if (!Object.keys(found).length) return;
  if (Object.keys(getUtm()).length) return;
  memoryUtm = found;
  write(UTM_KEY, JSON.stringify(found));
}

export function getUtm(): Utm {
  if (typeof window === "undefined") return memoryUtm;
  const raw = read(UTM_KEY);
  if (!raw) return memoryUtm;
  try {
    return JSON.parse(raw) as Utm;
  } catch {
    return memoryUtm;
  }
}

export function getConsent(): Consent {
  if (typeof window === "undefined") return memoryConsent;
  const v = read(CONSENT_KEY);
  return v === "granted" || v === "denied" ? v : memoryConsent;
}

export function setConsent(value: Exclude<Consent, null>) {
  memoryConsent = value;
  write(CONSENT_KEY, value);
  if (value === "granted") loadScripts();
}

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    fbq?: (...args: unknown[]) => void;
  }
}

let loaded = false;
export function loadScripts() {
  if (loaded || typeof document === "undefined" || getConsent() !== "granted") return;
  loaded = true;
  if (GA4_ID) {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(..._args: unknown[]) {
      // gtag exige o objeto `arguments` (não um array) no dataLayer.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    } as Gtag;
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID);
  }
  if (METRICOOL_HASH) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://tracker.metricool.com/resources/be.js";
    s.onload = () => (window as unknown as { beTracker?: { t: (o: unknown) => void } }).beTracker?.t({ hash: METRICOOL_HASH });
    document.head.appendChild(s);
  }
  if (META_PIXEL_ID) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
    const fbq = function (...args: unknown[]) {
      (fbq as unknown as { q: unknown[] }).q.push(args);
    };
    (fbq as unknown as { q: unknown[] }).q = [];
    window.fbq = fbq;
    window.fbq("init", META_PIXEL_ID);
    window.fbq("track", "PageView");
  }
}

export type EventName =
  | "clique_checkup"
  | "clique_whatsapp"
  | "clique_direct"
  | "envio_formulario"
  | "uso_calculadora"
  | "abrir_faq";

/** Só dispara com IDs configurados e consentimento dado. */
export function track(name: EventName, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined" || !trackingConfigured() || getConsent() !== "granted") return;
  const withPage = { pagina: window.location.pathname, ...params };
  window.gtag?.("event", name, withPage);
  window.fbq?.("trackCustom", name, withPage);
}
