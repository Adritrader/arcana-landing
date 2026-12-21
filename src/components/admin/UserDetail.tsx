"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { collection, doc, getDoc, getDocs, limit, orderBy, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import * as actions from "./actions";
import { acquisitionOfVisit, subState, visitOf, type PaymentDoc, type SubDoc, type Visit } from "./data";
import { cardName, describe, type Kind } from "./describe";
import { errorText, fmtDate, fmtDay, fmtNum, isPremiumLive, premiumLabel, tsMs, type UserDoc } from "./format";
import { addDays, dayOf, fmtMoney, fmtSecs, label, longDay, today } from "./metrics/types";
import { countryOf, originOf, personName } from "./people";
import { DeviceText, OriginChip } from "./ui";

type Entitlement = { id: string; active: boolean; until: number | null; productId?: string; updatedAt?: number };

/** Una línea de la historia del usuario. `server`: lo guarda el servidor para todas las cuentas (no depende de la analítica). */
type Line = { key: string; at: number; kind: Kind | "session"; text: string; detail?: string | null; server?: boolean };

const PREMIUM_OPTIONS = [
  { label: "7 días", days: 7 },
  { label: "30 días", days: 30 },
  { label: "1 año", days: 365 },
  { label: "Sin caducidad", days: null },
];

const PLAN = { yearly: "anual", monthly: "mensual" } as const;
const time = new Intl.DateTimeFormat("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" });
const dayTitle = (d: string) => (d === today() ? "Hoy" : d === addDays(today(), -1) ? "Ayer" : longDay(d));
/** Lo del servidor y un evento medido son lo mismo si pasan con menos de 15 minutos de diferencia. */
const SAME_MS = 15 * 60_000;

export function UserDetail({ uid, onClose, onChanged }: { uid: string; onClose: () => void; onChanged: (u: UserDoc) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [user, setUser] = useState<UserDoc | null | undefined>(undefined);
  const [ents, setEnts] = useState<Entitlement[]>([]);
  const [lines, setLines] = useState<Line[] | null>(null);
  const [first, setFirst] = useState<Visit | null>(null);
  const [money, setMoney] = useState<{ paid: number; currency: string; subs: SubDoc[] } | null>(null);
  const [partial, setPartial] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [premiumDays, setPremiumDays] = useState(1);
  const [everything, setEverything] = useState(false);

  const reload = useCallback(async () => {
    const [u, e] = await Promise.all([getDoc(doc(db, "users", uid)), getDocs(collection(db, "users", uid, "entitlements"))]);
    const next = u.exists() ? ({ id: u.id, ...u.data() } as UserDoc) : null;
    setUser(next);
    setEnts(e.docs.map((d) => ({ id: d.id, ...d.data() }) as Entitlement));
    return next;
  }, [uid]);

  /** Todo lo que se sabe de lo que ha hecho, en una sola historia. Si algo falla (regla o índice), sale lo demás. */
  const loadStory = useCallback(async (u: UserDoc | null) => {
    const fail: string[] = [];
    const get = <T,>(what: string, p: Promise<T>) =>
      p.catch((e) => {
        fail.push(`${what}: ${errorText(e)}`);
        return null;
      });
    const [events, sessions, firstSession, days, readings, payments, subs] = await Promise.all([
      get("eventos", getDocs(query(collection(db, "users", uid, "events"), orderBy("ts", "desc"), limit(200)))),
      get("visitas", getDocs(query(collection(db, "users", uid, "sessions"), orderBy("start", "desc"), limit(40)))),
      get("primera visita", getDocs(query(collection(db, "users", uid, "sessions"), orderBy("start"), limit(1)))),
      get("cartas del día", getDocs(query(collection(db, "users", uid, "days"), orderBy("at", "desc"), limit(40)))),
      get("tiradas", getDocs(query(collection(db, "users", uid, "readings"), orderBy("createdAt", "desc"), limit(40)))),
      get("cobros", getDocs(query(collection(db, "payments"), where("uid", "==", uid)))),
      get("suscripciones", getDocs(query(collection(db, "subscriptions"), where("uid", "==", uid)))),
    ]);
    const out: Line[] = [];
    const tracked: { at: number; kind: Kind }[] = [];

    for (const d of events?.docs ?? []) {
      const e = d.data();
      const at = tsMs(e.ts);
      if (!at) continue;
      const { kind, text } = describe(String(e.name ?? ""), e.props as Record<string, unknown>);
      out.push({ key: `e/${d.id}`, at, kind, text });
      tracked.push({ at, kind });
    }
    for (const d of sessions?.docs ?? []) {
      const v = visitOf(d);
      if (!v.start) continue;
      const o = originOf(acquisitionOfVisit(v));
      const from = o.kind === "app" ? null : `desde ${o.label}${o.detail ? ` (${o.detail})` : ""}`;
      const mins = v.last && v.start ? fmtSecs((v.last - v.start) / 1000) : null;
      out.push({
        key: `s/${d.id}`,
        at: v.start,
        kind: "session",
        text: `Se conectó a las ${time.format(v.start)}`,
        detail: [deviceLine(v), mins && `${mins} (${fmtSecs(v.active)} en uso)`, from].filter(Boolean).join(" · "),
      });
    }
    const near = (at: number, kind: Kind) => tracked.some((t) => t.kind === kind && Math.abs(t.at - at) < SAME_MS);
    for (const d of days?.docs ?? []) {
      const x = d.data();
      const at = typeof x.at === "number" ? x.at : null;
      if (!at || near(at, "card")) continue;
      out.push({ key: `d/${d.id}`, at, kind: "card", text: `Sacó su carta del día: ${cardName(x.cardId)}${x.reversed ? " (invertida)" : ""}`, server: true });
    }
    for (const d of readings?.docs ?? []) {
      const x = d.data();
      const at = typeof x.createdAt === "number" ? x.createdAt : null;
      if (!at || near(at, "reading")) continue;
      const topic = typeof x.topic === "string" && x.topic ? ` sobre ${label("topic", x.topic).toLowerCase()}` : "";
      out.push({ key: `r/${d.id}`, at, kind: "reading", text: `Hizo la tirada ${label("spread", String(x.spreadId ?? ""))}${topic} (${Array.isArray(x.cards) ? x.cards.length : "?"} cartas)`, server: true });
    }
    const pays = (payments?.docs ?? []).map((d) => ({ id: d.id, ...d.data() }) as PaymentDoc);
    for (const p of pays) {
      const what = p.plan ? `Mistique+ ${PLAN[p.plan]}` : "Mistique+";
      out.push({ key: `p/${p.id}`, at: p.at, kind: "money", text: `Pagó ${fmtMoney(p.amount, p.currency)} · ${what}`, detail: p.reason === "subscription_cycle" ? "renovación" : p.live ? null : "pago de pruebas", server: true });
    }
    const subList = (subs?.docs ?? []).map((d) => ({ id: d.id, ...d.data() }) as SubDoc);
    for (const s of subList) {
      const plan = s.plan ? ` ${PLAN[s.plan]}` : "";
      if (s.trialStart) out.push({ key: `t/${s.id}`, at: s.trialStart, kind: "money", text: `Empezó la prueba gratis de Mistique+${plan}`, detail: s.trialEnd ? `hasta el ${fmtDay(s.trialEnd)}` : null, server: true });
      if (s.canceledAt) out.push({ key: `c/${s.id}`, at: s.canceledAt, kind: "money", text: `Canceló Mistique+${plan}`, detail: s.cancelAt || s.periodEnd ? `acceso hasta el ${fmtDay(s.cancelAt ?? s.periodEnd)}` : null, server: true });
    }
    if (u?.createdAt) out.push({ key: "created", at: u.createdAt, kind: "signup", text: "Creó su cuenta", server: true });

    out.sort((a, b) => b.at - a.at);
    setLines(out);
    setFirst(firstSession && !firstSession.empty ? visitOf(firstSession.docs[0]) : null);
    const currency = pays[0]?.currency ?? subList[0]?.currency ?? "eur";
    const live = pays.filter((p) => p.live);
    setMoney({ paid: live.reduce((s, p) => s + p.amount, 0), currency, subs: subList });
    setPartial(fail.length ? fail.join(" · ") : null);
  }, [uid]);

  useEffect(() => {
    ref.current?.showModal();
    setMsg(null);
    setLines(null);
    setMoney(null);
    setFirst(null);
    reload()
      .then(loadStory)
      .catch((e) => setMsg({ kind: "error", text: errorText(e) }));
  }, [uid, reload, loadStory]);

  const run = async (text: string, fn: () => Promise<unknown>) => {
    setBusy(true);
    setMsg(null);
    try {
      await fn();
      const u = await reload();
      if (u) onChanged(u);
      setMsg({ kind: "ok", text });
    } catch (e) {
      setMsg({ kind: "error", text: errorText(e) });
    } finally {
      setBusy(false);
    }
  };

  const grantPremium = () => {
    const opt = PREMIUM_OPTIONS[premiumDays];
    return run(`Mistique+ regalado (${opt.label.toLowerCase()}).`, () => actions.grantPremium(uid, opt.days));
  };
  const revokePremium = () => {
    if (!confirm("¿Quitar el Mistique+ regalado? Las suscripciones de pago no se tocan.")) return;
    return run("Mistique+ regalado retirado.", () => actions.revokePremium(uid));
  };
  const promo = ents.find((e) => e.id === "promo");

  const shown = useMemo(() => (lines ?? []).filter((l) => everything || l.kind !== "tech"), [lines, everything]);
  const groups = useMemo(() => {
    const out: { day: string; lines: Line[] }[] = [];
    for (const l of shown) {
      const d = dayOf(l.at);
      if (out.at(-1)?.day !== d) out.push({ day: d, lines: [] });
      out.at(-1)!.lines.push(l);
    }
    return out;
  }, [shown]);

  const acquisition = user?.acquisition ?? (first ? acquisitionOfVisit(first) : null);
  const sub = money?.subs.find((s) => ["trialing", "active", "past_due"].includes(s.status)) ?? [...(money?.subs ?? [])].sort((a, b) => b.created - a.created)[0];

  return (
    <dialog ref={ref} className="adm-drawer" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div className="adm-drawer__inner">
        <header className="adm-drawer__head">
          <div>
            <h2 className="adm-h2">{user ? personName(user.displayName, uid) : "…"}</h2>
            <p className="adm-mute adm-small adm-mono">{uid}</p>
          </div>
          <button className="icon-btn" onClick={() => ref.current?.close()} aria-label="Cerrar">
            ✕
          </button>
        </header>

        {msg && <p className={msg.kind === "ok" ? "adm-ok" : "adm-error"}>{msg.text}</p>}
        {user === undefined && <p className="adm-mute">Cargando…</p>}
        {user === null && <p className="adm-mute">No hay ningún perfil con este UID en Firestore.</p>}

        {user && (
          <>
            <dl className="adm-dl">
              <Item k="Plan" v={<span className={`tag ${isPremiumLive(user.premium) ? "tag--plus" : "tag--free"}`}>{premiumLabel(user.premium)}</span>} />
              <Item k="Suscripción" v={sub ? `${subState(sub).label}${sub.plan ? ` · ${PLAN[sub.plan]}` : ""}${renewal(sub)}` : user.premium?.source === "promo" ? "Regalado" : "—"} />
              <Item k="Ha pagado" v={money ? (money.paid ? fmtMoney(money.paid, money.currency) : "Nada") : "…"} />
              <Item k="Llegó desde" v={<OriginChip acquisition={acquisition} />} />
              <Item k="Dispositivo" v={<DeviceText device={user.activity?.device ?? acquisition} />} />
              <Item k="País" v={countryOf(user.tz)?.name ?? "—"} />
              <Item k="Idioma · zona horaria" v={`${user.lang ?? "—"} · ${user.tz ?? "—"}`} />
              <Item k="Alta" v={fmtDate(user.createdAt)} />
              <Item k="Última vez activo" v={user.activity?.lastActive ? longDay(user.activity.lastActive) : user.streak?.lastDate ? longDay(user.streak.lastDate) : "—"} />
              <Item k="Días activos" v={fmtNum(user.activity?.days)} />
              <Item k="Racha" v={`${fmtNum(user.streak?.current)} (mejor ${fmtNum(user.streak?.best)})`} />
              <Item k="Tiradas · diario" v={`${fmtNum(user.stats?.readings)} · ${fmtNum(user.stats?.journal)}`} />
              <Item k="Qué le trae" v={answer(user.onboarding?.intents, "intents")} />
              <Item k="Cuánto sabe de tarot" v={answer(user.onboarding?.experience, "experience")} />
              <Item k="Cómo dice que nos conoció" v={answer(user.onboarding?.heardFrom, "heardFrom")} />
              <Item k="Baraja" v={user.deckSelected ?? "—"} />
            </dl>

            <h3 className="adm-h3">Qué ha hecho</h3>
            <div className="adm-row adm-row--spread">
              <p className="adm-small adm-mute">
                La carta del día, las tiradas y los pagos salen siempre; las visitas y el resto, solo si aceptó la analítica.
              </p>
              <label className="adm-small adm-check">
                <input type="checkbox" checked={everything} onChange={(e) => setEverything(e.target.checked)} /> Ver también pantallas y pasos
              </label>
            </div>
            {partial && <p className="adm-error adm-small">No se pudo leer todo: {partial}</p>}
            {lines === null && <p className="adm-mute adm-small">Cargando…</p>}
            {lines?.length === 0 && <p className="adm-mute adm-small">Nada todavía.</p>}
            <div className="adm-timeline">
              {groups.map((g) => (
                <section key={g.day}>
                  <h4 className="adm-timeline__day">{dayTitle(g.day)}</h4>
                  <ol>
                    {g.lines.map((l) => (
                      <li key={l.key} className={`adm-event adm-event--${l.kind}`}>
                        <time className="adm-event__time">{time.format(l.at)}</time>
                        <span className="adm-event__dot" aria-hidden="true" />
                        <span className="adm-event__body">
                          <span className="adm-event__text">{l.text}</span>
                          {l.detail && <span className="adm-small adm-mute"> · {l.detail}</span>}
                        </span>
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>

            <h3 className="adm-h3">Regalar Mistique+</h3>
            <div className="adm-row">
              <select className="adm-input" value={premiumDays} onChange={(e) => setPremiumDays(Number(e.target.value))} aria-label="Duración">
                {PREMIUM_OPTIONS.map((o, i) => (
                  <option key={o.label} value={i}>
                    {o.label}
                  </option>
                ))}
              </select>
              <button className="btn btn--gold btn--sm" disabled={busy} onClick={grantPremium}>
                Regalar
              </button>
              {promo?.active && (
                <button className="btn btn--ghost btn--sm" disabled={busy} onClick={revokePremium}>
                  Quitar regalo
                </button>
              )}
            </div>
            {ents.length > 0 && (
              <ul className="adm-list adm-list--dense adm-small adm-mute">
                {ents.map((e) => (
                  <li key={e.id}>
                    Acceso <strong>{e.id === "promo" ? "regalado" : e.id}</strong>: {e.active ? (e.until ? `hasta el ${fmtDay(e.until)}` : "sin caducidad") : "inactivo"} · actualizado{" "}
                    {fmtDate(e.updatedAt)}
                  </li>
                ))}
              </ul>
            )}

            <p className="adm-mute adm-small">Las preguntas de las tiradas y el diario son privados y no se muestran aquí.</p>
          </>
        )}
      </div>
    </dialog>
  );
}

function deviceLine(v: Visit): string {
  const os = v.os ? { android: "Android", ios: "iPhone", windows: "Windows", macos: "Mac", linux: "Linux" }[v.os] ?? v.os : null;
  const how = v.platform === "ios" || v.platform === "android" ? "app" : v.display === "standalone" ? "app instalada" : "navegador";
  return [os, how].filter(Boolean).join(", ");
}

function renewal(s: SubDoc): string {
  if (s.status === "trialing" && s.trialEnd) return ` · prueba hasta el ${fmtDay(s.trialEnd)}`;
  const end = s.cancelAt ?? s.periodEnd;
  if (!end || ["canceled", "incomplete_expired", "unpaid"].includes(s.status)) return "";
  return s.cancelAtPeriodEnd ? ` · termina el ${fmtDay(end)}` : ` · se renueva el ${fmtDay(end)}`;
}

/** Respuesta de la bienvenida: «No contestó» si la saltó, «—» si es de antes de que existiera la pregunta. */
function answer(v: string | string[] | null | undefined, kind: string): string {
  if (v === undefined) return "—";
  if (v === null || (Array.isArray(v) && !v.length)) return "No contestó";
  return (Array.isArray(v) ? v : [v]).map((x) => label(kind, x)).join(", ");
}

function Item({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div>
      <dt>{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}
