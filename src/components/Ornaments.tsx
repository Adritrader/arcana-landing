import { litPath } from "@/lib/moon";

/** Antetítulo de sección como capítulo de un grimorio: numeral romano + nombre. */
export function Chapter({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="eyebrow chapter">
      <span className="chapter__n" aria-hidden="true">{n}</span>
      {children}
    </p>
  );
}

/** Las ocho fases de la luna en fila (decorativo, se dibuja en build). */
export function MoonPhases({ className = "phases", size = 10 }: { className?: string; size?: number }) {
  const r = size / 2 - 0.5;
  const gap = size * 1.9;
  return (
    <svg className={className} viewBox={`0 0 ${gap * 7 + size} ${size}`} height={size} aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => {
        const cx = i * gap + size / 2;
        const cy = size / 2;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} className="phases__dark" />
            {i > 0 && <path d={litPath(i / 8, cx, cy, r)} className="phases__lit" />}
          </g>
        );
      })}
    </svg>
  );
}

/** Separador ornamental entre secciones: línea · fases lunares · línea. */
export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span className="divider__line" />
      <span className="divider__star">✦</span>
      <MoonPhases size={12} />
      <span className="divider__star">✦</span>
      <span className="divider__line" />
    </div>
  );
}

/** Cinta infinita de texto (decorativa; el contenido real está en su sección). */
export function Ticker({ items }: { items: string[] }) {
  const row = items.flatMap((item, i) => [
    <span key={`t${i}`}>{item}</span>,
    <span key={`s${i}`} className="ticker__star">✦</span>,
  ]);
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        <div className="ticker__group">{row}</div>
        <div className="ticker__group">{row}</div>
      </div>
    </div>
  );
}
