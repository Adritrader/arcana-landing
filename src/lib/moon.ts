/**
 * Fase lunar calculada en el cliente (misma aproximación que `src/lib/astro.ts` de la app:
 * edad sinódica a partir de una luna nueva de referencia). Precisión de ±1 día, suficiente
 * para mostrar la fase y el % iluminado.
 */
const SYNODIC_MONTH = 29.530588853;
/** Luna nueva de referencia: 6 ene 2000, 18:14 UTC */
const REF_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

export type MoonInfo = {
  /** 0 = nueva, 0.5 = llena, (0..1) */
  fraction: number;
  /** días desde la luna nueva */
  age: number;
  /** 0..1 */
  illumination: number;
  /** 0..7 (nueva, creciente, cuarto creciente, gibosa creciente, llena, …) */
  phaseIndex: number;
};

export function getMoon(date: Date = new Date()): MoonInfo {
  const days = (date.getTime() - REF_NEW_MOON) / 86_400_000;
  const age = ((days % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const fraction = age / SYNODIC_MONTH;
  const illumination = (1 - Math.cos(2 * Math.PI * fraction)) / 2;
  const phaseIndex = Math.floor(fraction * 8 + 0.5) % 8;
  return { fraction, age, illumination, phaseIndex };
}

/**
 * Path SVG de la parte iluminada de la luna (hemisferio norte: crece por la derecha).
 * Dibuja un semicírculo exterior y vuelve por la elipse del terminador.
 */
export function litPath(fraction: number, cx: number, cy: number, r: number): string {
  const k = Math.cos(2 * Math.PI * fraction);
  const rx = Math.abs(k) * r;
  const waxing = fraction < 0.5;
  const outer = waxing ? 1 : 0;
  const inner = waxing ? (k > 0 ? 0 : 1) : k > 0 ? 1 : 0;
  const top = `${cx} ${cy - r}`;
  const bottom = `${cx} ${cy + r}`;
  return `M ${top} A ${r} ${r} 0 0 ${outer} ${bottom} A ${rx} ${r} 0 0 ${inner} ${top} Z`;
}
