// Constantes e helpers de movimento. Nenhum componente define duração ou easing por conta própria.
// O GSAP é carregado por import dinâmico (fora do bundle inicial); sem ele, o site funciona igual.
import type { gsap as GsapType } from "gsap";

export const MOTION = {
  duracao: 0.6,
  duracaoCurta: 0.3,
  ease: "power2.out",
  deslocamento: 24,
  stagger: 0.08,
  inicio: "top 80%",
} as const;

export type Gsap = typeof GsapType;

/** Itens de um grupo: no mobile, no máximo 4 em sequência. */
function atrasoDoItem(i: number, mobile: boolean) {
  return Math.min(i, mobile ? 3 : i) * MOTION.stagger;
}

/** Já visível ao carregar (acima do gatilho)? Então não esconde, para não piscar. */
function jaVisivel(el: Element) {
  return el.getBoundingClientRect().top < window.innerHeight * 0.8;
}

/**
 * Entrada com fade + deslocamento de 24 px, uma vez só.
 * O estado escondido só é aplicado aqui, pelo GSAP, depois de carregado.
 */
export function revelar(gsap: Gsap, alvos: Element[], gatilho: Element, mobile: boolean) {
  if (!alvos.length || jaVisivel(gatilho)) return;
  alvos.forEach((el, i) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: MOTION.deslocamento },
      {
        opacity: 1,
        y: 0,
        duration: MOTION.duracao,
        ease: MOTION.ease,
        delay: atrasoDoItem(i, mobile),
        scrollTrigger: { trigger: gatilho, start: MOTION.inicio, once: true },
        onStart: () => ((el as HTMLElement).style.willChange = "transform, opacity"),
        onComplete: () => {
          (el as HTMLElement).style.willChange = "";
          gsap.set(el, { clearProps: "transform,opacity" });
        },
      },
    );
  });
}

/** Conta de 0 até o valor exibido, mantendo formato e unidade (usado nas próximas fases). */
export function contarNumero(gsap: Gsap, el: HTMLElement, trigger: Element = el) {
  const original = el.textContent ?? "";
  const m = original.match(/-?\d+(?:[.,]\d+)?/);
  if (!m) return;
  const alvo = parseFloat(m[0].replace(",", "."));
  const decimais = (m[0].split(/[.,]/)[1] ?? "").length;
  const virgula = m[0].includes(",");
  const estado = { v: 0 };
  el.setAttribute("aria-label", original);
  gsap.to(estado, {
    v: alvo,
    duration: 1.2,
    ease: "power1.out",
    scrollTrigger: { trigger, start: MOTION.inicio, once: true },
    onUpdate: () => {
      let t = estado.v.toFixed(decimais);
      if (virgula) t = t.replace(".", ",");
      el.textContent = original.replace(m[0], t);
    },
    onComplete: () => (el.textContent = original),
  });
}

/** Desenha uma linha SVG via stroke-dashoffset (usado nas próximas fases). */
export function desenharLinha(gsap: Gsap, path: SVGGeometryElement, trigger: Element = path) {
  const len = path.getTotalLength();
  path.style.strokeDasharray = `${len}`;
  gsap.fromTo(
    path,
    { strokeDashoffset: len },
    {
      strokeDashoffset: 0,
      duration: MOTION.duracao,
      ease: MOTION.ease,
      scrollTrigger: { trigger, start: MOTION.inicio, once: true },
    },
  );
}

// Elementos que nunca animam (2.7) e áreas do hero (2.5).
export const NUNCA_ANIMAR =
  "header, .whatsapp-float, .cookie-banner, form, .notice, .seal, .home-hero, .cf-hero, .sol-topo, .page-header, footer, [data-no-motion]";

// Grupos: seus filhos entram em sequência. Cabeçalhos de seção entram sozinhos.
export const GRUPOS =
  ".card-grid:not(.cols-4), .kpi-grid, .suppliers-cards, .service-grid-visual, .sol-grid, .plan-grid, .check-list, .step-list, .cf-open-steps, .cf-cycle-list, .sol-steps";
export const ALVOS_SOLTOS = ".section-head, .section-text, .table-wrap, .prose-note, .cta-final .section-inner";
