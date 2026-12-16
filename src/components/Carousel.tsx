"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

/**
 * Carrusel horizontal con scroll-snap nativo (deslizable en móvil, con flechas en escritorio).
 * Sin JS sigue funcionando como una fila desplazable.
 */
export function Carousel({
  children,
  className,
  prevLabel,
  nextLabel,
  note,
}: {
  children: React.ReactNode;
  className?: string;
  prevLabel: string;
  nextLabel: string;
  /** Nota breve que comparte fila con las flechas. */
  note?: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div className={className ? `carousel ${className}` : "carousel"}>
      <ul className="carousel__track" ref={track} tabIndex={0}>
        {children}
      </ul>
      <div className="container carousel__foot">
        {note && <p className="micro">{note}</p>}
        <div className="carousel__nav">
          <button type="button" className="icon-btn" onClick={() => go(-1)} disabled={edges.start} aria-label={prevLabel}>
            <Icon name="left" size={20} />
          </button>
          <button type="button" className="icon-btn" onClick={() => go(1)} disabled={edges.end} aria-label={nextLabel}>
            <Icon name="right" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
