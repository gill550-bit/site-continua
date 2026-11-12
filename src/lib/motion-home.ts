// Interações da home (fase 2). Chamado de dentro de gsap.matchMedia: reverte sozinho ao trocar de rota.
import { MOTION, revelar, type Gsap } from "@/lib/motion";

/** 3.2 Hero: H1 e imagem nunca começam escondidos (são o LCP). */
function hero(gsap: Gsap, main: HTMLElement, mobile: boolean) {
  const hero = main.querySelector<HTMLElement>(".home-hero");
  if (!hero) return;
  // A entrada em sequência dos itens secundários (eyebrow, subtítulo, botões, microcopy) NÃO foi aplicada:
  // o HTML já chega visível (regra 2.1) e o GSAP só carrega depois, então esconder para animar faria
  // o botão sumir e reaparecer (pisca). Fica estático; só o parallax abaixo.
  // Parallax leve só no desktop: no máximo 40 px, sem rotação. A imagem é ampliada um pouco para não abrir vão.
  const img = hero.querySelector<HTMLElement>(".hero-image");
  if (img && !mobile) {
    gsap.fromTo(
      img,
      { y: -20, scale: 1.1 },
      {
        y: 20,
        scale: 1.1,
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
      },
    );
  }
}

/** 3.4 (bloco verde escuro com 3 itens): entrada em sequência e traço do ícone desenhado em 0,5 s. */
function faixaConfianca(gsap: Gsap, main: HTMLElement, mobile: boolean) {
  const banner = main.querySelector<HTMLElement>(".trust-banner");
  if (!banner) return;
  const itens = Array.from(banner.querySelectorAll<HTMLElement>(".trust-item"));
  revelar(gsap, itens, banner.querySelector(".trust-content") ?? banner, mobile);
  itens.forEach((item) => {
    item.querySelectorAll<SVGGeometryElement>("svg path, svg line, svg circle, svg rect, svg polyline, svg ellipse").forEach((forma) => {
      const len = forma.getTotalLength?.();
      if (!len || !isFinite(len)) return;
      if (item.getBoundingClientRect().top < window.innerHeight * 0.8) return;
      gsap.fromTo(
        forma,
        { strokeDasharray: len, strokeDashoffset: len },
        {
          strokeDashoffset: 0,
          duration: 0.5,
          ease: MOTION.ease,
          scrollTrigger: { trigger: item, start: MOTION.inicio, once: true },
          onComplete: () => gsap.set(forma, { clearProps: "strokeDasharray,strokeDashoffset" }),
        },
      );
    });
  });
}

export function aplicarHome(gsap: Gsap, main: HTMLElement, mobile: boolean) {
  hero(gsap, main, mobile);
  faixaConfianca(gsap, main, mobile);
}

/** 3.10 Símbolo do CTA final: é PNG (não tem traço), então só fade, sem redesenhar nem recolorir. */
export function simboloCta(gsap: Gsap, main: HTMLElement) {
  main.querySelectorAll<HTMLElement>(".cf-cta-mark").forEach((img) => {
    const alvo = parseFloat(getComputedStyle(img).opacity);
    if (img.getBoundingClientRect().top < window.innerHeight * 0.8) return;
    gsap.fromTo(
      img,
      { opacity: 0 },
      {
        opacity: alvo,
        duration: MOTION.duracao,
        ease: MOTION.ease,
        scrollTrigger: { trigger: img, start: MOTION.inicio, once: true },
        onComplete: () => gsap.set(img, { clearProps: "opacity" }),
      },
    );
  });
}
