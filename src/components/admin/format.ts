import type { Acquisition, Device } from "./people";

const dateFmt = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium", timeStyle: "short" });
const dayFmt = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium" });
const numFmt = new Intl.NumberFormat("es-ES");

export const fmtDate = (ms?: number | null) => (ms ? dateFmt.format(ms) : "—");
export const fmtDay = (ms?: number | null) => (ms ? dayFmt.format(ms) : "—");
export const fmtNum = (n?: number | null) => (typeof n === "number" ? numFmt.format(n) : "—");

/** Milisegundos de un `Timestamp` de Firestore (o de un número). */
export const tsMs = (v: unknown): number | null =>
  typeof v === "number" ? v : v && typeof (v as { toMillis?: unknown }).toMillis === "function" ? (v as { toMillis(): number }).toMillis() : null;

/** Parámetros de un evento en una línea: `spread=celtic · topic=amor`. */
export function fmtProps(props: unknown, max = 140): string {
  if (!props || typeof props !== "object") return "";
  const s = Object.entries(props as Record<string, unknown>)
    .filter(([, v]) => v !== null && v !== undefined && v !== "")
    .map(([k, v]) => `${k}=${Array.isArray(v) ? v.join(",") : typeof v === "object" ? JSON.stringify(v) : String(v)}`)
    .join(" · ");
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

/** Mensaje legible de un error de Firebase (Auth, Firestore y Functions). */
export function errorText(e: unknown): string {
  const err = e as { code?: string; message?: string };
  if (err?.code === "permission-denied") return "Sin permiso: las reglas de Firestore no permiten esta operación.";
  if (err?.code === "functions/permission-denied")
    return "Sin permiso para recalcular: tu email tiene que estar en ADMIN_EMAILS de las functions (repo de la app) o tener el claim admin.";
  if (err?.code === "functions/not-found") return "La función refreshMetrics no está desplegada (repo de la app: npm run deploy:backend).";
  if (err?.code === "functions/deadline-exceeded") return "El cálculo tardó demasiado. Prueba con menos días: lo ya calculado se ha guardado.";
  if (err?.code === "failed-precondition" && err.message?.includes("index")) return "Falta un índice de Firestore: " + err.message;
  return err?.message || String(e);
}

export type Premium = {
  active: boolean;
  until?: number | null;
  source?: string | null;
  plan?: "monthly" | "yearly" | null;
  cancelAtPeriodEnd?: boolean;
  periodEnd?: number | null;
};

/**
 * Perfil `users/{uid}` tal como lo escribe la app (`functions/src/game.ts`, `shared/progress.ts`).
 * `onboarding`, `activity` y `acquisition` los añaden la bienvenida y el cálculo de métricas (`functions/src/metrics.ts`).
 */
export type UserDoc = {
  id: string;
  displayName?: string;
  onboarded?: boolean;
  lang?: string;
  tz?: string;
  createdAt?: number;
  premium?: Premium;
  streak?: { current: number; best: number; lastDate: string | null };
  stats?: { readings: number; journal: number };
  today?: { date: string; readingsUsed: number };
  deckSelected?: string;
  /** Respuestas de la bienvenida (opcionales). */
  onboarding?: { intents?: string[] | null; experience?: string | null; heardFrom?: string | null; at?: unknown };
  /** Último día activo (AAAA-MM-DD), días activos en total y dispositivo de su última visita medida. */
  activity?: { lastActive?: string; days?: number; device?: Device };
  /** Procedencia y dispositivo de su primera visita medida (solo si aceptó la analítica). */
  acquisition?: Acquisition;
};

export function premiumLabel(p?: Premium): string {
  if (!p?.active) return "Gratis";
  if (p.until && p.until < Date.now()) return "Caducado";
  return p.until ? `Mistique+ hasta ${fmtDay(p.until)}` : "Mistique+ sin caducidad";
}

export const isPremiumLive = (p?: Premium) => Boolean(p?.active && (!p.until || p.until > Date.now()));
