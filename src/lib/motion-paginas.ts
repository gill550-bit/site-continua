// Interações de /check-up e /como-funciona (fase 3). Rodam dentro de gsap.matchMedia: revertem ao trocar de rota.
import { MOTION, contarNumero, type Gsap } from "@/lib/motion";

const naTela = (el: Element, fator = 0.8) => el.getBoundingClientRect().top < window.innerHeight * fator;

/** 3.6 Painel de Impacto: números contam até o valor exibido; o comparativo aparece depois. Todos os itens iguais. */
function painel(gsap: Gsap, main: HTMLElement) {
  main.querySelectorAll<HTMLElement>(".kpi-grid").forEach((grid) => {
    grid.querySelectorAll<HTMLElement>(".kpi").forEach((kpi) => {
      const valor = kpi.querySelector<HTMLElement>(".kpi-value");
      const rodape = kpi.querySelector<HTMLElement>(".kpi-foot");
      if (valor) contarNumero(gsap, valor, grid);
      if (rodape && !naTela(grid)) {
        gsap.fromTo(
          rodape,
          { opacity: 0 },
          {
            opacity: 1,
            duration: MOTION.duracaoCurta,
            ease: MOTION.ease,
            delay: 1.2 + 0.2,
            scrollTrigger: { trigger: grid, start: MOTION.inicio, once: true },
            onComplete: () => gsap.set(rodape, { clearProps: "opacity" }),
          },
        );
      }
    });
  });
}

/** 3.8 Cartões em grade de 4 colunas: cada linha entra quando chega na tela, em sequência dentro da linha. */
function cartoesPorLinha(gsap: Gsap, main: HTMLElement, mobile: boolean) {
  main.querySelectorAll<HTMLElement>(".card-grid.cols-4").forEach((grid) => {
    const colunas = Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(" ").length);
    Array.from(grid.children).forEach((el, i) => {
      if (naTela(el)) return;
      const delay = Math.min(i % colunas, mobile ? 3 : colunas) * MOTION.stagger;
      gsap.fromTo(
        el,
        { opacity: 0, y: MOTION.deslocamento },
        {
          opacity: 1,
          y: 0,
          duration: MOTION.duracao,
          ease: MOTION.ease,
          delay,
          scrollTrigger: { trigger: el, start: MOTION.inicio, once: true },
          onComplete: () => gsap.set(el, { clearProps: "transform,opacity" }),
        },
      );
    });
  });
}

/** 3.5 Linha que conecta os passos se desenha com a rolagem; cada número aparece quando a linha chega nele. */
function linhasDosPassos(gsap: Gsap, main: HTMLElement) {
  const conjuntos: [string, string][] = [
    [".cf-open-steps", ".cf-open-num"],
    [".cf-cycle-list", ".cf-cycle-num"],
  ];
  conjuntos.forEach(([lista, num]) => {
    main.querySelectorAll<HTMLElement>(lista).forEach((ol) => {
      if (naTela(ol, 0.75)) return;
      const numeros = Array.from(ol.querySelectorAll<HTMLElement>(num));
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ol, start: "top 75%", end: "bottom 60%", scrub: true },
      });
      tl.fromTo(ol, { "--linha": 0 }, { "--linha": 1, duration: 1 }, 0);
      numeros.forEach((n, i) => {
        const t = numeros.length > 1 ? (i / (numeros.length - 1)) * 0.85 : 0;
        tl.fromTo(n, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.15 }, t);
      });
    });
  });
}

export function aplicarPaginas(gsap: Gsap, main: HTMLElement, mobile: boolean) {
  painel(gsap, main);
  cartoesPorLinha(gsap, main, mobile);
  linhasDosPassos(gsap, main);
}
