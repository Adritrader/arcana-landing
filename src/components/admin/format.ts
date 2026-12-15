const dateFmt = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium", timeStyle: "short" });
const dayFmt = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium" });
const numFmt = new Intl.NumberFormat("es-ES");

export const fmtDate = (ms?: number | null) => (ms ? dateFmt.format(ms) : "—");
export const fmtDay = (ms?: number | null) => (ms ? dayFmt.format(ms) : "—");
export const fmtNum = (n?: number | null) => (typeof n === "number" ? numFmt.format(n) : "—");

/** Mensaje legible de un error de Firebase (Auth y Firestore). */
export function errorText(e: unknown): string {
  const err = e as { code?: string; message?: string };
  if (err?.code === "permission-denied") return "Sin permiso: las reglas de Firestore no permiten esta operación.";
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

/** Perfil `users/{uid}` tal como lo escribe la app (`functions/src/game.ts`, `shared/progress.ts`). */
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
};

export function premiumLabel(p?: Premium): string {
  if (!p?.active) return "Gratis";
  if (p.until && p.until < Date.now()) return "Caducado";
  return p.until ? `Mistique+ hasta ${fmtDay(p.until)}` : "Mistique+ sin caducidad";
}

export const isPremiumLive = (p?: Premium) => Boolean(p?.active && (!p.until || p.until > Date.now()));
