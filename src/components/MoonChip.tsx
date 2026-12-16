"use client";

import { useEffect, useState } from "react";
import { fill } from "@/i18n";
import { getMoon, litPath, type MoonInfo } from "@/lib/moon";

/**
 * Píldora «en directo» del hero con la luna de hoy. Ocupa su sitio desde el HTML estático
 * (sin saltos de maquetación) y el contenido aparece al calcular la fase en el navegador.
 * En pantallas estrechas usa `short` (fase y porcentaje) para caber en una línea.
 */
export function MoonChip({ phases, template, short }: { phases: string[]; template: string; short: string }) {
  const [moon, setMoon] = useState<MoonInfo | null>(null);
  useEffect(() => setMoon(getMoon()), []);
  return (
    <p className={`moon-chip${moon ? " is-ready" : ""}`} aria-live="polite">
      <span className="moon-chip__pulse" aria-hidden="true" />
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <circle cx="10" cy="10" r="8" fill="#232650" />
        {moon && <path d={litPath(moon.fraction, 10, 10, 8)} fill="#E8CF9A" />}
      </svg>
      {moon ? (
        <>
          <span className="moon-chip__long">{fill(template, vars(moon, phases))}</span>
          <span className="moon-chip__short">{fill(short, vars(moon, phases))}</span>
        </>
      ) : (
        <span> </span>
      )}
    </p>
  );
}

const vars = (moon: MoonInfo, phases: string[]) => ({ phase: phases[moon.phaseIndex], pct: Math.round(moon.illumination * 100) });
