"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { CardArt, CardBack } from "./CardArt";

const HOLD_MS = 1300;

/**
 * Demo del ritual: mantener pulsada la carta hace crecer el halo; al completarse
 * vibra (si el dispositivo lo permite) y la carta se da la vuelta. Sin sonido automático.
 * Accesible con teclado: mantener Espacio o Intro.
 */
export function HoldToReveal({
  cardName,
  holdLabel,
  againLabel,
  advice,
}: {
  cardName: string;
  holdLabel: string;
  againLabel: string;
  advice: string;
}) {
  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const holding = useRef(false);
  const raf = useRef<number | null>(null);
  const last = useRef(0);
  const prog = useRef(0);

  const loop = useCallback((now: number) => {
    const dt = last.current ? now - last.current : 16;
    last.current = now;
    const delta = dt / HOLD_MS;
    prog.current = Math.min(1, Math.max(0, prog.current + (holding.current ? delta : -delta * 2.5)));
    setProgress(prog.current);
    if (prog.current >= 1) {
      holding.current = false;
      setRevealed(true);
      try {
        navigator.vibrate?.(35);
      } catch {}
      track("landing_demo_reveal");
      raf.current = null;
      return;
    }
    if (prog.current > 0 || holding.current) raf.current = requestAnimationFrame(loop);
    else raf.current = null;
  }, []);

  const start = useCallback(() => {
    if (revealed) return;
    holding.current = true;
    last.current = 0;
    if (raf.current == null) raf.current = requestAnimationFrame(loop);
  }, [revealed, loop]);

  const stop = useCallback(() => {
    holding.current = false;
  }, []);

  useEffect(() => () => {
    if (raf.current) cancelAnimationFrame(raf.current);
  }, []);

  const reset = () => {
    prog.current = 0;
    setProgress(0);
    setRevealed(false);
  };

  return (
    <div className="demo">
      <button
        type="button"
        className={`demo__card flip${revealed ? " is-revealed" : ""}${progress > 0 && !revealed ? " is-holding" : ""}`}
        style={{ "--p": progress } as React.CSSProperties}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          start();
        }}
        onPointerUp={stop}
        onPointerCancel={stop}
        onPointerLeave={stop}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            start();
          }
        }}
        onKeyUp={(e) => {
          if (e.key === " " || e.key === "Enter") stop();
        }}
        onContextMenu={(e) => e.preventDefault()}
        aria-label={revealed ? cardName : holdLabel}
        aria-live="polite"
      >
        <span className="demo__halo" aria-hidden="true" />
        <span className="flip__inner">
          <span className="flip__face flip__back">
            <CardBack />
          </span>
          <span className="flip__face flip__front">
            <CardArt style="celeste" label={cardName} id="demo" />
          </span>
        </span>
        <svg className="demo__ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="46" pathLength={1} style={{ strokeDashoffset: 1 - progress }} />
        </svg>
      </button>
      <div className="demo__caption" aria-live="polite">
        {revealed ? (
          <>
            <p className="demo__advice">{advice}</p>
            <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
              {againLabel}
            </button>
          </>
        ) : (
          <p className="demo__hint">{holdLabel}</p>
        )}
      </div>
    </div>
  );
}
