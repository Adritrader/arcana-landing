/**
 * Métricas diarias que calcula la app (`computeMetrics`, cada noche a las 00:30 de Madrid) en
 * `metricsDaily/{AAAA-MM-DD}`. Copia de `DailyMetrics` en `shared/metrics.ts` del repo de la app:
 * si cambia allí, cambiarla aquí.
 */
export type Counts = Record<string, number>;

/** `rate` de 0 a 1 (null si la cohorte está vacía). */
export interface Retention {
  cohort: number;
  returned: number;
  rate: number | null;
}

export interface DailyMetrics {
  date: string;
  tz: string;
  version: 1;
  computedAt?: number;
  /** El día no había terminado al calcularlo. */
  partial?: boolean;
  users: {
    /** DAU (todos). */
    active: number;
    /** Activos con permiso de analítica. */
    tracked: number;
    new: number;
    returning: number;
    wau?: number;
    mau?: number;
    /** DAU / MAU, de 0 a 1. */
    stickiness?: number | null;
  };
  /** De las cuentas nuevas, lo que hicieron ese mismo día. */
  activation: { signups: number; onboarded: number; revealed: number; read: number; journaled: number; birth: number };
  actions: { reveals: number; revealers: number; readings: number; readers: number; journal: number; journalers: number };
  readings: { bySpread: Counts; byTopic: Counts };
  sessions: {
    count: number;
    users: number;
    perUser: number;
    avgSeconds: number;
    medianSeconds: number;
    avgActiveSeconds: number;
    medianActiveSeconds: number;
    avgScreens: number;
    /** Sesiones de una sola pantalla, de 0 a 1. */
    bounceRate: number | null;
  };
  events: Counts;
  screens: Counts;
  /** Usuarios distintos en cada paso (`FUNNEL`). */
  funnel: Counts;
  paywall: {
    views: number;
    viewers: number;
    byReason: Counts;
    starts: number;
    successes: number;
    cancels: number;
    byProduct: Counts;
    conversion: number | null;
  };
  breakdown: { platform: Counts; os: Counts; lang: Counts; display: Counts; source: Counts; referrer: Counts; newByLang: Counts; newBySource: Counts };
  onboarding: { intents: Counts; experience: Counts; heardFrom: Counts };
  /** Las 10 cartas del día que más salieron ('m17' = La Estrella; menores: 'copas-01'…). */
  cards: { id: string; n: number }[];
  /** Foto de Mistique+ al calcular (no es del día). */
  premium?: { users: number; active: number; monthly: number; yearly: number; promo: number; cancelling: number } | null;
  /** Se rellena cuando pasan 1, 7 y 30 días. */
  retention?: { d1?: Retention; d7?: Retention; d30?: Retention };
}

/** Pasos del embudo, en orden (`FUNNEL` en `shared/metrics.ts` de la app). */
export const FUNNEL: [string, string][] = [
  ["app_open", "Abren la app"],
  ["daily_preview_reveal", "Descubren la carta sin cuenta"],
  ["sign_up", "Crean la cuenta"],
  ["onboarding_complete", "Terminan la bienvenida"],
  ["daily_reveal", "Descubren la carta del día"],
  ["reading_complete", "Terminan una tirada"],
  ["paywall_view", "Ven Mistique+"],
  ["purchase_start", "Van a pagar"],
  ["purchase_success", "Pagan"],
];

/** Nombres legibles de los valores de cada desglose (los que no estén salen tal cual). */
export const LABELS: Record<string, Record<string, string>> = {
  reason: {
    limite: "Sin consultas gratis hoy",
    tirada: "Tirada de Mistique+",
    baraja: "Baraja",
    historial: "Historial",
    diario: "Límite de notas del diario",
    "cielo-personal": "Cielo personal",
    perfil: "Botón en Tú",
    landing: "Plan elegido en la landing",
    direct: "Botón de la cabecera",
  },
  intents: {
    love: "Amor y relaciones",
    work: "Trabajo y estudios",
    money: "Dinero",
    growth: "Crecimiento personal",
    decision: "Una decisión",
    learn: "Aprender tarot",
  },
  experience: { new: "Es su primera vez", some: "Conoce lo básico", practice: "Lo practica" },
  heardFrom: { instagram: "Instagram", tiktok: "TikTok", google: "Google", friend: "Alguien se lo contó", youtube: "YouTube", other: "Otro" },
  display: { browser: "Navegador", standalone: "Instalada como app" },
  topic: { amor: "Amor", trabajo: "Trabajo", dinero: "Dinero", bienestar: "Bienestar", general: "General", sino: "Sí o no" },
  spread: {
    yesNo: "Sí o no",
    ppf: "Pasado, presente, futuro",
    mbs: "Mente, cuerpo, espíritu",
    path: "El camino",
    heart: "Tirada del corazón",
    lunar: "Ciclo lunar",
    crossroads: "Encrucijada",
    horseshoe: "Herradura",
    celtic: "Cruz Celta",
    year: "Rueda del año",
  },
  product: { monthly: "Mensual", yearly: "Anual", annual: "Anual" },
  any: { "(saltado)": "No contestó", "(directo)": "Directo, sin origen", "(otros)": "Otros", "(sin dato)": "Sin dato", referral: "Otra web (sin utm)" },
};

export const label = (kind: string, key: string) => LABELS[kind]?.[key] ?? LABELS.any[key] ?? key;

/* ───────── fechas (días de Madrid, como las métricas) ───────── */

export const METRICS_TZ = "Europe/Madrid";

/** Hoy en Madrid, AAAA-MM-DD. */
export const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: METRICS_TZ }).format(new Date());

export function addDays(date: string, n: number): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

const shortFmt = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", timeZone: "UTC" });
const longFmt = new Intl.DateTimeFormat("es-ES", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
/** «12 dic». */
export const shortDay = (date: string) => shortFmt.format(new Date(`${date}T12:00:00Z`));
/** «vie, 12 dic». */
export const longDay = (date: string) => longFmt.format(new Date(`${date}T12:00:00Z`));

/* ───────── sumas de un periodo ───────── */

/** Suma los desgloses de varios días. */
export function sumCounts(list: (Counts | undefined)[]): Counts {
  const out: Counts = {};
  for (const c of list) for (const [k, n] of Object.entries(c ?? {})) out[k] = (out[k] ?? 0) + n;
  return out;
}

export const sum = (list: (number | undefined | null)[]) => list.reduce<number>((s, n) => s + (n ?? 0), 0);

/** Media ponderada (p. ej. de duraciones, por número de sesiones). */
export function weighted(days: DailyMetrics[], value: (d: DailyMetrics) => number | null | undefined, weight: (d: DailyMetrics) => number): number | null {
  let total = 0;
  let w = 0;
  for (const d of days) {
    const v = value(d);
    const k = weight(d);
    if (v == null || !k) continue;
    total += v * k;
    w += k;
  }
  return w ? total / w : null;
}

export const ratio = (a: number, b: number) => (b ? a / b : null);

/* ───────── formatos ───────── */

const num = new Intl.NumberFormat("es-ES");
const dec = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 });
export const fmtN = (n: number | null | undefined) => (n == null ? "—" : num.format(Math.round(n)));
export const fmtDec = (n: number | null | undefined) => (n == null ? "—" : dec.format(n));
/** 0,234 → «23 %» (una cifra decimal si es menor que 10 %). */
export const fmtPct = (r: number | null | undefined) =>
  r == null ? "—" : `${new Intl.NumberFormat("es-ES", { maximumFractionDigits: r < 0.1 ? 1 : 0 }).format(r * 100)} %`;
/** 95 → «1 min 35 s». */
export function fmtSecs(s: number | null | undefined): string {
  if (s == null) return "—";
  const r = Math.round(s);
  if (r < 60) return `${r} s`;
  const m = Math.floor(r / 60);
  return r % 60 ? `${m} min ${r % 60} s` : `${m} min`;
}
