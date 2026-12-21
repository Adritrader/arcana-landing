"use client";

import { useEffect, useRef, useState } from "react";
import { fmtN, fmtPct, longDay, shortDay } from "./types";

/**
 * Gráficos del panel de métricas, en SVG a mano (sin librerías). Reglas: una sola escala por gráfico,
 * líneas de 2 px, barras de 24 px como mucho con el extremo redondeado, rejilla tenue, leyenda con dos o
 * más series y una tabla con los datos debajo de cada gráfico. La información emergente sale al pasar
 * el ratón o con las flechas del teclado; nunca es la única forma de ver un valor.
 *
 * Colores (`--viz-*` en admin.css): la paleta categórica por defecto, en sus tonos para fondo oscuro,
 * validada sobre `--surface` (#171a35) para daltonismo y contraste.
 */

/** Ancho del contenedor, para dibujar a tamaño real (el texto no se escala). */
function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.floor(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

/** Escala de 0 a un número redondo, con pasos enteros (los gráficos cuentan personas). */
export function niceScale(max: number, ticks = 4): { top: number; step: number } {
  if (!(max > 0)) return { top: ticks, step: 1 };
  const raw = max / ticks;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const step = Math.max(1, (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10) * mag);
  return { top: step * Math.ceil(max / step), step };
}

const compact = new Intl.NumberFormat("es-ES", { notation: "compact", maximumFractionDigits: 1 });
const tick = (n: number, top: number) => (top >= 10_000 ? compact.format(n) : fmtN(n));
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

/** Índice bajo el puntero o elegido con las flechas: la cruz busca la fecha, no la línea. */
function useScrub(n: number, toIndex: (x: number) => number) {
  const [idx, setIdx] = useState<number | null>(null);
  return {
    idx,
    handlers: {
      tabIndex: 0,
      onPointerMove: (e: React.PointerEvent<SVGSVGElement>) => setIdx(toIndex(e.clientX - e.currentTarget.getBoundingClientRect().left)),
      onPointerLeave: () => setIdx(null),
      onFocus: () => setIdx(n - 1),
      onBlur: () => setIdx(null),
      onKeyDown: (e: React.KeyboardEvent) => {
        const moves: Record<string, (i: number) => number> = {
          ArrowLeft: (i) => i - 1,
          ArrowRight: (i) => i + 1,
          Home: () => 0,
          End: () => n - 1,
        };
        if (e.key === "Escape") setIdx(null);
        else if (moves[e.key]) setIdx((i) => clamp(moves[e.key](i ?? n - 1), 0, n - 1));
        else return;
        e.preventDefault();
      },
    },
  };
}

type TipRow = { key: string; label: string; value: string; color?: string };

/** Información emergente: el valor manda y el nombre va detrás. Se da la vuelta cerca del borde derecho. */
function Tip({ x, w, title, rows }: { x: number; w: number; title: string; rows: TipRow[] }) {
  const flip = x > w * 0.6;
  return (
    <div className="viz-tip" aria-hidden="true" style={{ left: x, transform: flip ? "translateX(calc(-100% - 12px))" : "translateX(12px)" }}>
      <p className="viz-tip__title">{title}</p>
      {rows.map((r) => (
        <p key={r.key} className="viz-tip__row">
          {r.color && <span className="viz-key viz-key--line" style={{ background: r.color }} />}
          <strong>{r.value}</strong>
          <span>{r.label}</span>
        </p>
      ))}
    </div>
  );
}

export function Legend({ items, kind = "line" }: { items: { label: string; color: string }[]; kind?: "line" | "rect" }) {
  return (
    <ul className="viz-legend">
      {items.map((i) => (
        <li key={i.label}>
          <span className={`viz-key viz-key--${kind}`} style={{ background: i.color }} />
          {i.label}
        </li>
      ))}
    </ul>
  );
}

/** Fechas del eje X: unas pocas, repartidas, que quepan. */
/** Etiquetas del eje x a paso fijo, contando desde el final: el último día (o mes) siempre lleva la suya. */
function xTicks(n: number, width: number, minGap = 64): number[] {
  if (n <= 1) return [0];
  const k = clamp(Math.floor(width / minGap), 2, n);
  const step = Math.ceil((n - 1) / (k - 1));
  const out: number[] = [];
  for (let i = n - 1; i >= 0; i -= step) out.unshift(i);
  return out;
}

const dayLabel = (date: string, isPartial: boolean) => (isPartial ? "hoy" : shortDay(date));

/* ───────────────────────── líneas ───────────────────────── */

export type Series = { key: string; label: string; color: string; values: (number | null | undefined)[] };

/**
 * Varias series en el tiempo, misma escala. `partialLast`: el último día no ha terminado; su tramo va
 * atenuado y se lee «hoy, hasta ahora».
 */
export function LineChart({
  dates,
  series,
  partialLast,
  height = 240,
  label,
  format = fmtN,
}: {
  dates: string[];
  series: Series[];
  partialLast?: boolean;
  height?: number;
  label: string;
  /** Formato de los valores (tooltip, etiquetas y eje). */
  format?: (n: number) => string;
}) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const n = dates.length;
  const M = { l: 44, r: 104, t: 12, b: 28 };
  const pw = Math.max(0, w - M.l - M.r);
  const ph = height - M.t - M.b;
  const { top, step } = niceScale(Math.max(0, ...series.flatMap((s) => s.values.map((v) => v ?? 0))));
  const x = (i: number) => M.l + (n <= 1 ? pw / 2 : (i * pw) / (n - 1));
  const y = (v: number) => M.t + ph - (v / top) * ph;
  const { idx, handlers } = useScrub(n, (px) => (n <= 1 ? 0 : clamp(Math.round(((px - M.l) / pw) * (n - 1)), 0, n - 1)));
  const full = partialLast ? n - 2 : n - 1;

  /** Trazo de `from` a `to`, cortado donde falte el dato. */
  const path = (values: Series["values"], from: number, to: number) => {
    let d = "";
    let pen = false;
    for (let i = from; i <= to; i++) {
      const v = values[i];
      if (v == null) {
        pen = false;
        continue;
      }
      d += `${pen ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`;
      pen = true;
    }
    return d;
  };

  // Etiquetas al final de cada línea; si se pisan, se quitan (quedan la leyenda y la tabla).
  const ends = series
    .map((s) => {
      let i = full;
      while (i >= 0 && s.values[i] == null) i--;
      return i >= 0 ? { s, i, v: s.values[i]!, y: y(s.values[i]!) } : null;
    })
    .filter((e): e is NonNullable<typeof e> => !!e)
    .sort((a, b) => a.y - b.y);
  const endsFit = ends.every((e, k) => k === 0 || e.y - ends[k - 1].y >= 15);

  return (
    <div className="viz" ref={ref} style={{ height }}>
      {w > 0 && n > 0 && (
        <svg width={w} height={height} role="img" aria-label={`${label}. Flechas: moverse por los días.`} {...handlers}>
          {Array.from({ length: top / step + 1 }, (_, k) => k * step).map((v) => (
            <g key={v}>
              <line className={v ? "viz-grid" : "viz-axis"} x1={M.l} x2={M.l + pw} y1={y(v)} y2={y(v)} />
              <text className="viz-tick" x={M.l - 8} y={y(v) + 4} textAnchor="end">
                {format === fmtN ? tick(v, top) : format(v)}
              </text>
            </g>
          ))}
          {xTicks(n, pw).map((i) => (
            <text key={i} className="viz-tick" x={x(i)} y={height - 8} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"}>
              {dayLabel(dates[i], !!partialLast && i === n - 1)}
            </text>
          ))}
          {series.map((s) => (
            <g key={s.key}>
              <path className="viz-line" d={path(s.values, 0, full)} stroke={s.color} />
              {partialLast && n > 1 && <path className="viz-line viz-line--partial" d={path(s.values, n - 2, n - 1)} stroke={s.color} />}
            </g>
          ))}
          {endsFit &&
            ends.map((e) => (
              <text key={e.s.key} className="viz-end" x={x(e.i) + 10} y={e.y + 4}>
                <tspan className="viz-end__v">{format(e.v)}</tspan> {e.s.label}
              </text>
            ))}
          {idx != null && (
            <g>
              <line className="viz-cross" x1={x(idx)} x2={x(idx)} y1={M.t} y2={M.t + ph} />
              {series.map((s) =>
                s.values[idx] == null ? null : <circle key={s.key} className="viz-dot" cx={x(idx)} cy={y(s.values[idx]!)} r={4} fill={s.color} />,
              )}
            </g>
          )}
        </svg>
      )}
      {idx != null && w > 0 && (
        <Tip
          x={x(idx)}
          w={w}
          title={partialLast && idx === n - 1 ? "Hoy, hasta ahora" : longDay(dates[idx])}
          rows={series.map((s) => ({ key: s.key, label: s.label, value: s.values[idx] == null ? "—" : format(s.values[idx]!), color: s.color }))}
        />
      )}
    </div>
  );
}

/* ───────────────────────── columnas ───────────────────────── */

/** Columna con el extremo de arriba redondeado y la base recta. */
function colPath(x: number, top: number, w: number, base: number, r = 4) {
  const h = base - top;
  if (h <= 0) return "";
  const k = Math.min(r, h, w / 2);
  return `M${x},${base}V${top + k}Q${x},${top} ${x + k},${top}H${x + w - k}Q${x + w},${top} ${x + w},${top + k}V${base}Z`;
}

/**
 * Una serie por día en columnas. `max`: el mayor valor de todos los gráficos pequeños que van juntos, para
 * que compartan escala y se puedan comparar.
 */
export function Columns({
  dates,
  values,
  color,
  max,
  partialLast,
  height = 150,
  label,
  ticks,
  titles,
  format = fmtN,
}: {
  /** Días (AAAA-MM-DD) o, con `ticks` y `titles`, cualquier clave. */
  dates: string[];
  values: (number | null | undefined)[];
  color: string;
  max?: number;
  partialLast?: boolean;
  height?: number;
  label: string;
  /** Etiquetas cortas del eje X (si no son días). */
  ticks?: string[];
  /** Títulos de la información emergente (si no son días). */
  titles?: string[];
  format?: (n: number) => string;
}) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const n = dates.length;
  const M = { l: 36, r: 8, t: 8, b: 24 };
  const pw = Math.max(0, w - M.l - M.r);
  const ph = height - M.t - M.b;
  const { top, step } = niceScale(max ?? Math.max(0, ...values.map((v) => v ?? 0)), 2);
  const slot = n ? pw / n : 0;
  const bw = clamp(slot - 2, 1, 24);
  const y = (v: number) => M.t + ph - (v / top) * ph;
  const cx = (i: number) => M.l + i * slot + slot / 2;
  const { idx, handlers } = useScrub(n, (px) => clamp(Math.floor((px - M.l) / (slot || 1)), 0, n - 1));

  return (
    <div className="viz" ref={ref} style={{ height }}>
      {w > 0 && n > 0 && (
        <svg width={w} height={height} role="img" aria-label={`${label}. Flechas: moverse por los días.`} {...handlers}>
          {Array.from({ length: top / step + 1 }, (_, k) => k * step).map((v) => (
            <g key={v}>
              <line className={v ? "viz-grid" : "viz-axis"} x1={M.l} x2={M.l + pw} y1={y(v)} y2={y(v)} />
              <text className="viz-tick" x={M.l - 6} y={y(v) + 4} textAnchor="end">
                {format === fmtN ? tick(v, top) : format(v)}
              </text>
            </g>
          ))}
          {values.map((v, i) =>
            v ? (
              <path
                key={dates[i]}
                d={colPath(cx(i) - bw / 2, y(v), bw, y(0))}
                fill={color}
                className={`viz-col${idx === i ? " is-hot" : ""}${partialLast && i === n - 1 ? " viz-col--partial" : ""}`}
              />
            ) : null,
          )}
          {xTicks(n, pw, ticks ? 52 : 90).map((i) => (
            <text key={i} className="viz-tick" x={cx(i)} y={height - 8} textAnchor="middle">
              {ticks ? ticks[i] : dayLabel(dates[i], !!partialLast && i === n - 1)}
            </text>
          ))}
          {idx != null && <line className="viz-cross" x1={cx(idx)} x2={cx(idx)} y1={M.t} y2={M.t + ph} />}
        </svg>
      )}
      {idx != null && w > 0 && (
        <Tip
          x={cx(idx)}
          w={w}
          title={titles ? titles[idx] : partialLast && idx === n - 1 ? "Hoy, hasta ahora" : longDay(dates[idx])}
          rows={[{ key: "v", label, value: values[idx] == null ? "—" : format(values[idx]!) }]}
        />
      )}
    </div>
  );
}

/* ───────────────────────── barras horizontales ───────────────────────── */

export type BarRow = { key: string; label: string; value: number };

/** Ranking: barras de un solo color, el número al final de cada una. Muestra `limit` y deja ver el resto. */
export function BarList({ rows, limit = 8, format = fmtN, empty = "Sin datos en este periodo." }: { rows: BarRow[]; limit?: number; format?: (n: number) => string; empty?: string }) {
  const [open, setOpen] = useState(false);
  const sorted = [...rows].filter((r) => r.value > 0).sort((a, b) => b.value - a.value);
  if (!sorted.length) return <p className="adm-mute adm-small">{empty}</p>;
  const max = sorted[0].value;
  const total = sorted.reduce((s, r) => s + r.value, 0);
  const shown = open ? sorted : sorted.slice(0, limit);
  return (
    <>
      <ul className="viz-bars">
        {shown.map((r) => (
          <li key={r.key} title={`${r.label}: ${format(r.value)} (${fmtPct(r.value / total)} del total)`}>
            <span className="viz-bars__label">{r.label}</span>
            <span className="viz-bars__track">
              <span className="viz-bars__bar" style={{ width: `${(r.value / max) * 100}%` }} />
            </span>
            <span className="viz-bars__value">{format(r.value)}</span>
          </li>
        ))}
      </ul>
      {sorted.length > limit && (
        <button type="button" className="adm-link" onClick={() => setOpen(!open)}>
          {open ? "Ver menos" : `Ver todos (${sorted.length})`}
        </button>
      )}
    </>
  );
}

/** Embudo: cada paso con cuántos llegan y qué parte del primer paso son. */
export function FunnelBars({ steps }: { steps: { key: string; label: string; value: number }[] }) {
  const base = steps[0]?.value ?? 0;
  const max = Math.max(0, ...steps.map((s) => s.value));
  if (!max) return <p className="adm-mute adm-small">Sin datos en este periodo.</p>;
  return (
    <ol className="viz-bars viz-bars--funnel">
      {steps.map((s, i) => (
        <li key={s.key}>
          <span className="viz-bars__label">
            {s.label}
            {i > 0 && base > 0 && <span className="adm-mute"> · {fmtPct(s.value / base)}</span>}
          </span>
          <span className="viz-bars__track">
            <span className="viz-bars__bar" style={{ width: `${(s.value / max) * 100}%` }} />
          </span>
          <span className="viz-bars__value">{fmtN(s.value)}</span>
        </li>
      ))}
    </ol>
  );
}

/* ───────────────────────── cifras ───────────────────────── */

export type Delta = { text: string; dir: "up" | "down" | "flat" };

/** Cifra con su cambio. Aquí subir siempre es bueno: verde con ▲, rojizo con ▼ (nunca solo el color). */
export function Kpi({ label, value, delta, hint }: { label: string; value: string; delta?: Delta | null; hint?: string }) {
  return (
    <div className="adm-card viz-kpi">
      <span className="viz-kpi__label">{label}</span>
      <strong className="viz-kpi__value">{value}</strong>
      {delta && (
        <span className={`viz-delta viz-delta--${delta.dir}`}>
          <span aria-hidden="true">{delta.dir === "up" ? "▲" : delta.dir === "down" ? "▼" : "="}</span> {delta.text}
        </span>
      )}
      {hint && <span className="viz-kpi__hint">{hint}</span>}
    </div>
  );
}

/** Los datos del gráfico en una tabla, plegada. */
export function DataTable({ head, rows, summary = "Ver los datos" }: { head: string[]; rows: (string | number)[][]; summary?: string }) {
  return (
    <details className="viz-tv">
      <summary>{summary}</summary>
      <div className="adm-table-wrap">
        <table className="adm-table adm-table--static adm-table--compact">
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={h} scope="col" className={i ? "adm-num" : undefined}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={String(r[0])}>
                {r.map((c, i) => (
                  <td key={i} className={i ? "adm-num" : undefined}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
