"use client";

import { useEffect, useState } from "react";
import { fill } from "@/i18n";
import { getMoon, litPath, type MoonInfo } from "@/lib/moon";

/**
 * Píldora «en directo» del hero con la luna de hoy. Ocupa su sitio desde el HTML estático
 * (sin saltos de maquetación) y el contenido aparece al calcular la fase en el navegador.
 */
export function MoonChip({ phases, template }: { phases: string[]; template: string }) {
  const [moon, setMoon] = useState<MoonInfo | null>(null);
  useEffect(() => setMoon(getMoon()), []);
  return (
    <p className={`moon-chip${moon ? " is-ready" : ""}`} aria-live="polite">
      <span className="moon-chip__pulse" aria-hidden="true" />
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <circle cx="10" cy="10" r="8" fill="#232650" />
        {moon && <path d={litPath(moon.fraction, 10, 10, 8)} fill="#E8CF9A" />}
      </svg>
      <span>{moon ? fill(template, { phase: phases[moon.phaseIndex], pct: Math.round(moon.illumination * 100) }) : " "}</span>
    </p>
  );
}
