import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ALVOS_SOLTOS, GRUPOS, NUNCA_ANIMAR } from "@/lib/motion";

/**
 * Entradas ao rolar (fade + 24 px), uma vez por elemento. GSAP carregado depois do primeiro render.
 * Sem JavaScript, sem GSAP ou com "reduzir movimento": nada é escondido e tudo aparece normalmente.
 */
export function MotionRoot() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    let cancelado = false;
    let limpar: (() => void) | undefined;

    const iniciar = async () => {
      try {
        const [{ gsap }, { ScrollTrigger }, { revelar }, { aplicarHome, simboloCta }, { aplicarPaginas }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("@/lib/motion"),
          import("@/lib/motion-home"),
          import("@/lib/motion-paginas"),
        ]);
        if (cancelado) return;
        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();
        mm.add({ ok: "(prefers-reduced-motion: no-preference)", mobile: "(max-width: 767px)" }, (ctx) => {
          if (!ctx.conditions?.["ok"]) return;
          const mobile = Boolean(ctx.conditions["mobile"]);
          const main = document.getElementById("conteudo");
          if (!main) return;
          const fora = (el: Element) => Boolean(el.closest(NUNCA_ANIMAR));
          const usados = new Set<Element>();

          aplicarHome(gsap, main, mobile);
          simboloCta(gsap, main);
          aplicarPaginas(gsap, main, mobile);

          main.querySelectorAll(GRUPOS).forEach((g) => {
            if (fora(g)) return;
            const itens = Array.from(g.children).filter((c) => !fora(c));
            itens.forEach((i) => usados.add(i));
            usados.add(g);
            revelar(gsap, itens, g, mobile);
          });
          main.querySelectorAll(ALVOS_SOLTOS).forEach((el) => {
            if (fora(el) || usados.has(el) || el.closest(GRUPOS)) return;
            revelar(gsap, [el], el, mobile);
          });
        });
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);
        void document.fonts?.ready.then(refresh);
        limpar = () => {
          window.removeEventListener("load", refresh);
          mm.revert();
        };
      } catch (e) {
        if (import.meta.env.DEV) console.warn("[motion]", e);
      }
    };
    // Só depois da hidratação (a rota é carregada sob demanda): mexer antes causaria divergência com o HTML do servidor.
    let t: ReturnType<typeof setTimeout> | undefined;
    const agendar = () => {
      t = setTimeout(() => {
        const idle = window.requestIdleCallback ?? ((fn: () => void) => setTimeout(fn, 1));
        idle(() => void iniciar(), { timeout: 800 });
      }, 250);
    };
    if (document.readyState === "complete") agendar();
    else window.addEventListener("load", agendar, { once: true });
    return () => {
      window.removeEventListener("load", agendar);
      if (t) clearTimeout(t);
      cancelado = true;
      limpar?.();
    };
  }, [pathname]);

  return null;
}
