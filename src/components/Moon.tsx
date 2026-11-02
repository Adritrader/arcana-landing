"use client";

import { useEffect, useState } from "react";
import { fill } from "@/i18n";
import { getMoon, litPath, type MoonInfo } from "@/lib/moon";

/** Luna en su fase actual, calculada en el navegador (el HTML estático no "caduca"). */
export function Moon({ phases, template }: { phases: string[]; template: string }) {
  const [moon, setMoon] = useState<MoonInfo | null>(null);
  useEffect(() => setMoon(getMoon()), []);

  return (
    <div className="moon">
      <svg viewBox="0 0 200 200" className={`moon__svg${moon ? " is-ready" : ""}`} aria-hidden="true">
        <defs>
          <radialGradient id="moon-lit" cx="0.42" cy="0.38" r="0.7">
            <stop offset="0" stopColor="#FBF3DD" />
            <stop offset="0.7" stopColor="#E8CF9A" />
            <stop offset="1" stopColor="#C9AE78" />
          </radialGradient>
          <filter id="moon-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>
        <circle cx="100" cy="100" r="78" fill="#1A1D3A" />
        <circle cx="100" cy="100" r="78" fill="none" stroke="rgba(232,207,154,.18)" />
        {moon && (
          <>
            <path d={litPath(moon.fraction, 100, 100, 78)} fill="#E8CF9A" opacity={0.25 * moon.illumination} filter="url(#moon-glow)" />
            <path d={litPath(moon.fraction, 100, 100, 78)} fill="url(#moon-lit)" />
          </>
        )}
        <g fill="rgba(13,15,31,.12)">
          <circle cx="78" cy="80" r="11" />
          <circle cx="122" cy="118" r="8" />
          <circle cx="96" cy="136" r="5" />
          <circle cx="128" cy="76" r="4" />
        </g>
      </svg>
      <p className="moon__label" aria-live="polite">
        {moon ? fill(template, { phase: phases[moon.phaseIndex], pct: Math.round(moon.illumination * 100) }) : " "}
      </p>
    </div>
  );
}
