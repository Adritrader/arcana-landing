"use client";

import { useEffect } from "react";

/** Bloques que aparecen al entrar en pantalla (escalonados entre hermanos). */
const REVEAL =
  ".divider, .section__head, .ritual__top .demo, .step, .spread, .decks-group__head, .fan-deck, .original, .habit, .journal__copy, .journal-card, .billing, .plan, .faq-layout__head, .faq__item, .final__inner > *";
/** Tarjetas con foco de luz que sigue al ratón. */
const SPOT = ".step, .spread, .habit, .plan, .original, .journal-card";

/**
 * Capa de efectos progresivos. Sin JS la página se ve completa y estática; con
 * `prefers-reduced-motion` solo se activa el foco de luz (no mueve nada).
 * - Revelado: solo oculta lo que está por debajo del pliegue, así no hay parpadeo.
 * - Foco: escribe --mx/--my en cada tarjeta (coordenadas locales del puntero).
 * - Parallax: escribe --px/--py (−0,5…0,5) en el hero.
 * - Farol: escribe --cx/--cy (coordenadas del puntero) en <html> para la luz del cielo.
 * - Contadores: `[data-count]` sube de 0 al valor final al verse.
 */
export function Effects() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    // --- revelado y contadores ---
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          // al terminar, quitar `.reveal` para que sus transiciones lentas no afecten a los :hover
          if (el.classList.contains("reveal")) setTimeout(() => el.classList.remove("reveal"), 1000 + (parseInt(el.style.getPropertyValue("--d")) || 0));
          if (el.dataset.count && !reduced) countUp(el);
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    if (!reduced) {
      document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        const i = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.setProperty("--d", `${Math.min(i, 6) * 70}ms`);
        el.classList.add("reveal");
      });
    }
    document.querySelectorAll<HTMLElement>(".reveal, [data-count], .journal-card").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    // --- foco de luz y parallax (solo ratón) ---
    const spots = Array.from(document.querySelectorAll<HTMLElement>(SPOT));
    const hero = document.querySelector<HTMLElement>(".hero");
    const root = document.documentElement;
    const lantern = document.querySelector<HTMLElement>(".lantern");
    let raf = 0;
    let last: PointerEvent | null = null;
    const frame = () => {
      raf = 0;
      if (!last) return;
      const { clientX: x, clientY: y } = last;
      // farol: luz tenue en el cielo, detrás del contenido
      root.style.setProperty("--cx", `${x}px`);
      root.style.setProperty("--cy", `${y}px`);
      lantern?.classList.add("is-on");
      for (const el of spots) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) continue;
        el.style.setProperty("--mx", `${x - r.left}px`);
        el.style.setProperty("--my", `${y - r.top}px`);
      }
      if (hero && !reduced) {
        const r = hero.getBoundingClientRect();
        if (r.bottom > 0) {
          hero.style.setProperty("--px", ((x - r.left) / r.width - 0.5).toFixed(3));
          hero.style.setProperty("--py", ((y - r.top) / r.height - 0.5).toFixed(3));
        }
      }
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    window.addEventListener("pointermove", move, { passive: true });
    cleanups.push(() => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    });

    return () => cleanups.forEach((c) => c());
  }, []);

  return null;
}

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const dur = 1400;
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / dur);
    el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 4))));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
