"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  collection, collectionGroup, doc, getDoc, getDocs, limit, orderBy, query, startAfter, Timestamp, where,
  type DocumentSnapshot,
} from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";
import { app, db } from "@/lib/firebase";
import { tsMs, type UserDoc } from "./format";
import type { Acquisition } from "./people";
import { addDays, dayOf, monthOf, startOfDay, today, type DailyMetrics } from "./metrics/types";

/**
 * Datos del panel. Lo que usan varias secciones (usuarios, suscripciones, cobros, métricas) se lee
 * una vez y se guarda mientras la pestaña esté abierta; «Actualizar» vuelve a leerlo.
 *
 * Colecciones que escribe el servidor (repo de la app): `subscriptions`, `payments`, `refunds`
 * (functions/src/billing.ts), `adminAlerts` (functions/src/admin.ts) y `metricsDaily`
 * (functions/src/metrics.ts).
 */

/* ───────────────────────── caché ───────────────────────── */

const cache = new Map<string, Promise<unknown>>();
const listeners = new Map<string, Set<() => void>>();

/** Carga con caché por clave. `reload()` la vuelve a pedir (y avisa a quien use la misma clave). */
export function useLoad<T>(key: string, loader: () => Promise<T>) {
  const [state, setState] = useState<{ data?: T; error?: unknown; loading: boolean }>({ loading: true });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let alive = true;
    if (!cache.has(key)) cache.set(key, loader());
    setState((s) => ({ ...s, loading: true }));
    (cache.get(key) as Promise<T>).then(
      (data) => alive && setState({ data, loading: false }),
      (error) => {
        cache.delete(key);
        if (alive) setState({ error, loading: false });
      },
    );
    const set = listeners.get(key) ?? new Set();
    const on = () => setTick((t) => t + 1);
    set.add(on);
    listeners.set(key, set);
    return () => {
      alive = false;
      set.delete(on);
    };
    // `loader` cambia en cada render: la clave manda.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, tick]);

  const reload = useCallback(() => {
    cache.delete(key);
    listeners.get(key)?.forEach((f) => f());
  }, [key]);

  return { ...state, reload };
}

/** Vuelve a leer todo (botón «Actualizar» de cada sección). */
export function reloadAll() {
  cache.clear();
  listeners.forEach((set) => set.forEach((f) => f()));
}

/* ───────────────────────── usuarios ───────────────────────── */

export const USERS_PAGE = 1000;

/** Las cuentas más recientes (`USERS_PAGE`). Para ver más, `loadMoreUsers`. */
export async function loadUsers(): Promise<{ users: UserDoc[]; last: DocumentSnapshot | null; more: boolean }> {
  const snap = await getDocs(query(collection(db, "users"), orderBy("createdAt", "desc"), limit(USERS_PAGE)));
  const users = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as UserDoc);
  users.forEach(rememberUser);
  return { users, last: snap.docs.at(-1) ?? null, more: snap.size === USERS_PAGE };
}

export async function loadMoreUsers(after: DocumentSnapshot) {
  const snap = await getDocs(query(collection(db, "users"), orderBy("createdAt", "desc"), startAfter(after), limit(USERS_PAGE)));
  const users = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as UserDoc);
  users.forEach(rememberUser);
  return { users, last: snap.docs.at(-1) ?? null, more: snap.size === USERS_PAGE };
}

/** Perfiles ya leídos, para poner nombre a avisos, cobros y actividad sin volver a pedirlos. */
const known = new Map<string, UserDoc | null>();
const pending = new Map<string, Promise<UserDoc | null>>();
const rememberUser = (u: UserDoc) => known.set(u.id, u);

export function getUser(uid: string): Promise<UserDoc | null> {
  if (known.has(uid)) return Promise.resolve(known.get(uid)!);
  let p = pending.get(uid);
  if (!p) {
    p = getDoc(doc(db, "users", uid)).then(
      (s) => {
        const u = s.exists() ? ({ id: s.id, ...s.data() } as UserDoc) : null;
        known.set(uid, u);
        pending.delete(uid);
        return u;
      },
      () => {
        pending.delete(uid);
        return null;
      },
    );
    pending.set(uid, p);
  }
  return p;
}

/** Perfiles de varias cuentas (los que falten se piden). */
export function useUsers(uids: (string | null | undefined)[]): Map<string, UserDoc | null> {
  const key = [...new Set(uids.filter((u): u is string => !!u))].sort().join(",");
  const [map, setMap] = useState<Map<string, UserDoc | null>>(new Map());
  useEffect(() => {
    let alive = true;
    const ids = key ? key.split(",") : [];
    Promise.all(ids.map(async (id) => [id, await getUser(id)] as const)).then((pairs) => alive && setMap(new Map(pairs)));
    return () => {
      alive = false;
    };
  }, [key]);
  return map;
}

/* ───────────────────────── métricas ───────────────────────── */

export async function loadMetrics(days = 100): Promise<DailyMetrics[]> {
  const q = query(collection(db, "metricsDaily"), where("date", ">=", addDays(today(), -days)), orderBy("date"), limit(days + 20));
  return (await getDocs(q)).docs.map((d) => d.data() as DailyMetrics);
}

/* ───────────────────────── hoy, en directo ───────────────────────── */

export type Visit = {
  id: string;
  uid: string;
  start: number | null;
  last: number | null;
  active: number;
  platform: string | null;
  os: string | null;
  display: string | null;
  utm: Record<string, string>;
  referrer: string | null;
  lang: string | null;
};

export const visitOf = (d: { id: string; data(): Record<string, unknown>; ref: { parent: { parent: { id: string } | null } } }): Visit => {
  const v = d.data();
  return {
    id: d.id,
    uid: d.ref.parent.parent?.id ?? "",
    start: tsMs(v.start),
    last: tsMs(v.last),
    active: typeof v.active === "number" ? v.active : 0,
    platform: (v.platform as string) ?? null,
    os: (v.os as string) ?? null,
    display: (v.display as string) ?? null,
    utm: (v.utm as Record<string, string>) ?? {},
    referrer: (v.referrer as string) ?? null,
    lang: (v.lang as string) ?? null,
  };
};

export type Today = {
  date: string;
  /** Usuarios con actividad hoy: sesión medida, carta del día, tirada o cuenta nueva (como el DAU del servidor). */
  active: number;
  /** Con la app abierta y en uso en los últimos 5 minutos (solo quien aceptó la analítica). */
  now: string[];
  newUsers: UserDoc[];
  reveals: number;
  readings: number;
  visits: Visit[];
  at: number;
};

const NOW_MS = 5 * 60_000;

export async function loadToday(): Promise<Today> {
  const date = today();
  const t0 = startOfDay(date);
  const [sessions, days, readings, fresh] = await Promise.all([
    getDocs(query(collectionGroup(db, "sessions"), where("start", ">=", Timestamp.fromMillis(t0)), limit(5000))),
    getDocs(query(collectionGroup(db, "days"), where("at", ">=", t0), limit(5000))),
    getDocs(query(collectionGroup(db, "readings"), where("createdAt", ">=", t0), limit(5000))),
    getDocs(query(collection(db, "users"), where("createdAt", ">=", t0), limit(1000))),
  ]);
  const visits = sessions.docs.map(visitOf);
  const owner = (d: { ref: { parent: { parent: { id: string } | null } } }) => d.ref.parent.parent?.id ?? "";
  const newUsers = fresh.docs.map((d) => ({ id: d.id, ...d.data() }) as UserDoc);
  newUsers.forEach(rememberUser);
  const active = new Set([...visits.map((v) => v.uid), ...days.docs.map(owner), ...readings.docs.map(owner), ...newUsers.map((u) => u.id)]);
  const cut = Date.now() - NOW_MS;
  const now = [...new Set(visits.filter((v) => (v.last ?? 0) >= cut).map((v) => v.uid))];
  return { date, active: active.size, now, newUsers, reveals: days.size, readings: readings.size, visits, at: Date.now() };
}

/** Procedencia y dispositivo de una visita, con la forma de `users/{uid}.acquisition`. */
export const acquisitionOfVisit = (v: Visit): Acquisition => ({
  source: v.utm.utm_source ?? null,
  medium: v.utm.utm_medium ?? null,
  campaign: v.utm.utm_campaign ?? null,
  referrer: v.referrer,
  platform: v.platform,
  os: v.os,
  display: v.display,
});

const firstVisits = new Map<string, Promise<Visit | null>>();

/** Primera visita medida de una cuenta (para las que aún no tienen `acquisition`, que se escribe de noche). */
function firstVisit(uid: string): Promise<Visit | null> {
  let p = firstVisits.get(uid);
  if (!p) {
    p = getDocs(query(collection(db, "users", uid, "sessions"), orderBy("start"), limit(1))).then(
      (s) => (s.empty ? null : visitOf(s.docs[0])),
      () => null,
    );
    firstVisits.set(uid, p);
  }
  return p;
}

/** Procedencia de cada cuenta: la guardada o, si falta, la de su primera visita medida. */
export function useAcquisitions(users: UserDoc[]): Map<string, Acquisition | null> {
  const missing = users.filter((u) => !u.acquisition).map((u) => u.id);
  const key = missing.join(",");
  const [found, setFound] = useState<Map<string, Acquisition | null>>(new Map());
  useEffect(() => {
    let alive = true;
    const ids = key ? key.split(",") : [];
    Promise.all(ids.map(async (id) => [id, await firstVisit(id)] as const)).then(
      (pairs) => alive && setFound(new Map(pairs.map(([id, v]) => [id, v ? acquisitionOfVisit(v) : null]))),
    );
    return () => {
      alive = false;
    };
  }, [key]);
  return useMemo(() => new Map(users.map((u) => [u.id, (u.acquisition as Acquisition | undefined) ?? found.get(u.id) ?? null])), [users, found]);
}

/** Sesiones medidas de los últimos `days` días (para «a qué hora entran»). */
export async function loadVisits(days = 30): Promise<Visit[]> {
  const t0 = startOfDay(addDays(today(), -days + 1));
  const snap = await getDocs(query(collectionGroup(db, "sessions"), where("start", ">=", Timestamp.fromMillis(t0)), limit(10000)));
  return snap.docs.map(visitOf);
}

/* ───────────────────────── Stripe (copia del servidor) ───────────────────────── */

export type SubDoc = {
  id: string;
  uid: string;
  status: string;
  plan: "monthly" | "yearly" | null;
  amount: number | null;
  currency: string | null;
  created: number;
  trialStart: number | null;
  trialEnd: number | null;
  periodEnd: number | null;
  cancelAtPeriodEnd: boolean;
  cancelAt: number | null;
  canceledAt: number | null;
  endedAt: number | null;
  live: boolean;
};
export type PaymentDoc = {
  id: string;
  uid: string | null;
  subscription: string | null;
  amount: number;
  currency: string;
  plan: "monthly" | "yearly" | null;
  reason: string | null;
  at: number;
  live: boolean;
};
export type RefundDoc = { id: string; uid: string | null; amount: number; charged: number; currency: string; at: number; live: boolean };

export type Billing = { subs: SubDoc[]; payments: PaymentDoc[]; refunds: RefundDoc[] };

export async function loadBilling(): Promise<Billing> {
  const [s, p, r] = await Promise.all([
    getDocs(collection(db, "subscriptions")),
    getDocs(query(collection(db, "payments"), orderBy("at", "desc"), limit(10000))),
    getDocs(collection(db, "refunds")),
  ]);
  return {
    subs: s.docs.map((d) => ({ id: d.id, ...d.data() }) as SubDoc),
    payments: p.docs.map((d) => ({ id: d.id, ...d.data() }) as PaymentDoc),
    refunds: r.docs.map((d) => ({ id: d.id, ...d.data() }) as RefundDoc),
  };
}

/** Solo los datos del modo elegido: real (`live`) o pruebas de Stripe. */
export const ofMode = (b: Billing, live: boolean): Billing => ({
  subs: b.subs.filter((x) => x.live === live),
  payments: b.payments.filter((x) => x.live === live),
  refunds: b.refunds.filter((x) => x.live === live),
});

/** Real si hay algo real; si solo hay datos de pruebas, pruebas. */
export const defaultMode = (b: Billing) => b.subs.some((s) => s.live) || b.payments.some((p) => p.live) || !(b.subs.length || b.payments.length);

/** La moneda más usada (normalmente euros). */
export function mainCurrency(b: Billing): string {
  const n = new Map<string, number>();
  for (const p of b.payments) n.set(p.currency, (n.get(p.currency) ?? 0) + 1);
  for (const s of b.subs) if (s.currency) n.set(s.currency, (n.get(s.currency) ?? 0) + 1);
  return [...n].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "eur";
}

export const PAYING = new Set(["active", "past_due"]);
export const isPaying = (s: SubDoc) => PAYING.has(s.status);
export const isTrial = (s: SubDoc) => s.status === "trialing";

export type SubState = { key: "trial" | "paying" | "cancelling" | "past_due" | "ended" | "other"; label: string };

export function subState(s: SubDoc): SubState {
  if (s.status === "trialing") return { key: s.cancelAtPeriodEnd ? "cancelling" : "trial", label: s.cancelAtPeriodEnd ? "Prueba cancelada" : "En prueba" };
  if (s.status === "past_due") return { key: "past_due", label: "Cobro pendiente" };
  if (s.status === "active") return s.cancelAtPeriodEnd ? { key: "cancelling", label: "Cancelará" } : { key: "paying", label: "Activa" };
  if (["canceled", "incomplete_expired", "unpaid"].includes(s.status)) return { key: "ended", label: "Terminada" };
  return { key: "other", label: s.status };
}

/** Último cobro de cada suscripción. */
export function lastPaymentBySub(payments: PaymentDoc[]): Map<string, PaymentDoc> {
  const m = new Map<string, PaymentDoc>();
  for (const p of payments) {
    if (!p.subscription) continue;
    const prev = m.get(p.subscription);
    if (!prev || p.at > prev.at) m.set(p.subscription, p);
  }
  return m;
}

/** Lo que aporta una suscripción al mes (céntimos): su último cobro real o, si aún no hay, su tarifa. */
export function monthlyValue(s: SubDoc, last?: PaymentDoc): number {
  const amount = last?.amount ?? s.amount ?? 0;
  return s.plan === "yearly" ? amount / 12 : amount;
}

/** MRR: ingreso mensual recurrente de las suscripciones de pago vivas (las de la prueba gratis no cuentan). */
export function mrr(b: Billing): number {
  const last = lastPaymentBySub(b.payments);
  return b.subs.filter(isPaying).reduce((sum, s) => sum + monthlyValue(s, last.get(s.id)), 0);
}

/** ¿Estaba de pago (`paying`) o en prueba (`trial`) el instante `t`? */
export function stateAt(s: SubDoc, t: number, paid: Set<string>): "paying" | "trial" | null {
  if (s.created > t) return null;
  const end = s.endedAt ?? (["canceled", "incomplete_expired", "unpaid"].includes(s.status) ? s.canceledAt ?? s.created : null);
  if (end != null && end <= t) return null;
  if (s.trialStart != null && s.trialEnd != null && t >= s.trialStart && t < s.trialEnd) return "trial";
  // Pagando: si tiene algún cobro, desde que acabó la prueba (o desde que empezó).
  return paid.has(s.id) ? "paying" : null;
}

/** Suscripciones de pago, en prueba y MRR al final de cada día. */
export function historyByDay(b: Billing, dates: string[]) {
  const paid = new Set(b.payments.map((p) => p.subscription).filter((x): x is string => !!x));
  const last = lastPaymentBySub(b.payments);
  return dates.map((d) => {
    const t = Math.min(Date.now(), startOfDay(addDays(d, 1)) - 1);
    let paying = 0;
    let trial = 0;
    let value = 0;
    for (const s of b.subs) {
      const st = stateAt(s, t, paid);
      if (st === "trial") trial++;
      if (st === "paying") {
        paying++;
        value += monthlyValue(s, last.get(s.id));
      }
    }
    return { date: d, paying, trial, mrr: value };
  });
}

/** Cobros y reembolsos por día (`dayOf`) o por mes (`monthOf`). */
export function sumBy(b: Billing, keyOf: (ms: number) => string) {
  const gross = new Map<string, number>();
  const refunded = new Map<string, number>();
  const count = new Map<string, number>();
  for (const p of b.payments) {
    const k = keyOf(p.at);
    gross.set(k, (gross.get(k) ?? 0) + p.amount);
    count.set(k, (count.get(k) ?? 0) + 1);
  }
  for (const r of b.refunds) refunded.set(keyOf(r.at), (refunded.get(keyOf(r.at)) ?? 0) + r.amount);
  return { gross, refunded, count };
}
export const byDay = (b: Billing) => sumBy(b, dayOf);
export const byMonth = (b: Billing) => sumBy(b, monthOf);

/* ───────────────────────── funciones del servidor ───────────────────────── */

const fns = () => getFunctions(app, "us-central1");

export const syncBilling = () =>
  httpsCallable<void, { subscriptions: number; newPayments: number; refunds: number; live: boolean }>(fns(), "syncBilling", { timeout: 540_000 })();
