"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";
import { CardArt, CardBack } from "./CardArt";

/**
 * Demo del ritual, igual que en la app: un toque a la carta y se da la vuelta con un halo.
 * Es un `<button>`: funciona con ratón, táctil y teclado (Intro o Espacio).
 */
export function RevealDemo({
  cardName,
  tapLabel,
  againLabel,
  advice,
}: {
  cardName: string;
  tapLabel: string;
  againLabel: string;
  advice: string;
}) {
  const [revealed, setRevealed] = useState(false);

  const reveal = () => {
    if (revealed) return;
    setRevealed(true);
    try {
      navigator.vibrate?.(30);
    } catch {}
    track("landing_demo_reveal");
  };

  return (
    <div className="demo">
      <button
        type="button"
        className={`demo__card flip${revealed ? " is-revealed" : ""}`}
        onClick={reveal}
        aria-label={revealed ? cardName : tapLabel}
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
      </button>
      <div className="demo__caption" aria-live="polite">
        {revealed ? (
          <>
            <p className="demo__advice">{advice}</p>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setRevealed(false)}>
              {againLabel}
            </button>
          </>
        ) : (
          <p className="demo__hint">{tapLabel}</p>
        )}
      </div>
    </div>
  );
}
