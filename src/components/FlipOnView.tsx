"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Añade `is-revealed` cuando el elemento entra en pantalla (tras `delay` ms).
 * Con `prefers-reduced-motion` la transición está desactivada en CSS y la carta aparece ya revelada.
 */
export function FlipOnView({ children, className, delay = 300 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      setRevealed(true);
      return;
    }
    let timer: number | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = window.setTimeout(() => setRevealed(true), delay);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [delay]);

  return (
    <div ref={ref} className={`${className ?? ""}${revealed ? " is-revealed" : ""}`}>
      {children}
    </div>
  );
}
