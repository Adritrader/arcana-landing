"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { collection, doc, getDoc, getDocs, limit, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import * as actions from "./actions";
import { errorText, fmtDate, fmtDay, fmtNum, fmtProps, isPremiumLive, premiumLabel, tsMs, type UserDoc } from "./format";
import { fmtSecs, label } from "./metrics/types";

type Entitlement = { id: string; active: boolean; until: number | null; productId?: string; updatedAt?: number };
type Reading = { id: string; spreadId: string; topic: string | null; cards: unknown[]; moon?: string; createdAt: number };
/** `users/{uid}/events`: lo escribe la app solo si la persona aceptó la analítica. */
type TrackedEvent = { id: string; name: string; ts?: unknown; screen?: string | null; props?: Record<string, unknown> };
/** `users/{uid}/sessions`: una visita. `active` en segundos. */
type Visit = {
  id: string;
  start?: unknown;
  last?: unknown;
  active?: number;
  events?: number;
  screens?: number;
  platform?: string;
  os?: string | null;
  lang?: string | null;
  display?: string | null;
  utm?: Record<string, string>;
  referrer?: string | null;
  entry?: string | null;
};

const PREMIUM_OPTIONS = [
  { label: "7 días", days: 7 },
  { label: "30 días", days: 30 },
  { label: "1 año", days: 365 },
  { label: "Sin caducidad", days: null },
];

export function UserDetail({ uid, onClose, onChanged }: { uid: string; onClose: () => void; onChanged: (u: UserDoc) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [user, setUser] = useState<UserDoc | null | undefined>(undefined);
  const [ents, setEnts] = useState<Entitlement[]>([]);
  const [readings, setReadings] = useState<Reading[]>([]);
  const [visits, setVisits] = useState<Visit[] | null>(null);
  const [events, setEvents] = useState<TrackedEvent[] | null>(null);
  const [trackError, setTrackError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [premiumDays, setPremiumDays] = useState(1);

  const reload = useCallback(async () => {
    const [u, e, r] = await Promise.all([
      getDoc(doc(db, "users", uid)),
      getDocs(collection(db, "users", uid, "entitlements")),
      getDocs(query(collection(db, "users", uid, "readings"), orderBy("createdAt", "desc"), limit(10))),
    ]);
    const next = u.exists() ? ({ id: u.id, ...u.data() } as UserDoc) : null;
    setUser(next);
    if (next) onChanged(next);
    setEnts(e.docs.map((d) => ({ id: d.id, ...d.data() }) as Entitlement));
    setReadings(r.docs.map((d) => ({ id: d.id, ...d.data() }) as Reading));
    // Aparte: si falta un índice o una regla, el resto de la ficha se sigue viendo.
    Promise.all([
      getDocs(query(collection(db, "users", uid, "sessions"), orderBy("start", "desc"), limit(20))),
      getDocs(query(collection(db, "users", uid, "events"), orderBy("ts", "desc"), limit(100))),
    ])
      .then(([s, ev]) => {
        setVisits(s.docs.map((d) => ({ id: d.id, ...d.data() }) as Visit));
        setEvents(ev.docs.map((d) => ({ id: d.id, ...d.data() }) as TrackedEvent));
        setTrackError(null);
      })
      .catch((e) => setTrackError(errorText(e)));
  }, [uid, onChanged]);

  useEffect(() => {
    ref.current?.showModal();
    setMsg(null);
    setVisits(null);
    setEvents(null);
    reload().catch((e) => setMsg({ kind: "error", text: errorText(e) }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uid]);

  const run = async (label: string, fn: () => Promise<unknown>) => {
    setBusy(true);
    setMsg(null);
    try {
      await fn();
      await reload();
      setMsg({ kind: "ok", text: label });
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

  return (
    <dialog ref={ref} className="adm-drawer" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div className="adm-drawer__inner">
        <header className="adm-drawer__head">
          <div>
            <h2 className="adm-h2">{user?.displayName || "Sin nombre"}</h2>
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
              <Item k="Fuente" v={user.premium?.active ? user.premium.source ?? "—" : "—"} />
              <Item k="Suscripción" v={subscriptionLabel(user)} />
              <Item k="Racha" v={`${fmtNum(user.streak?.current)} (mejor ${fmtNum(user.streak?.best)})`} />
              <Item k="Último día" v={user.streak?.lastDate ?? "—"} />
              <Item k="Consultas hoy" v={user.today ? `${fmtNum(user.today.readingsUsed)} (${user.today.date})` : "—"} />
              <Item k="Tiradas" v={fmtNum(user.stats?.readings)} />
              <Item k="Entradas de diario" v={fmtNum(user.stats?.journal)} />
              <Item k="Baraja" v={user.deckSelected ?? "—"} />
              <Item k="Idioma · zona" v={`${user.lang ?? "—"} · ${user.tz ?? "—"}`} />
              <Item k="Bienvenida" v={user.onboarded ? "Completada" : "Pendiente"} />
              <Item k="Alta" v={fmtDate(user.createdAt)} />
              <Item k="Días activos" v={fmtNum(user.activity?.days)} />
              <Item k="Último día activo" v={user.activity?.lastActive ?? "—"} />
              <Item k="Qué le trae" v={answer(user.onboarding?.intents, "intents")} />
              <Item k="Cuánto sabe de tarot" v={answer(user.onboarding?.experience, "experience")} />
              <Item k="Cómo nos conoció" v={answer(user.onboarding?.heardFrom, "heardFrom")} />
              <Item k="Llegó desde" v={acquisitionLabel(user)} />
            </dl>

            <h3 className="adm-h3">Acciones</h3>
            <div className="adm-actions">
              <div className="adm-action">
                <span className="adm-small adm-mute">Regalar Mistique+</span>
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
              </div>
            </div>

            <h3 className="adm-h3">Accesos premium</h3>
            {ents.length ? (
              <ul className="adm-list">
                {ents.map((e) => (
                  <li key={e.id}>
                    <strong>{e.id}</strong> · {e.active ? (e.until ? `hasta ${fmtDay(e.until)}` : "sin caducidad") : "inactivo"}
                    {e.productId && <span className="adm-mute"> · {e.productId}</span>}
                    <span className="adm-mute adm-small"> · {fmtDate(e.updatedAt)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="adm-mute adm-small">Ninguno.</p>
            )}

            <h3 className="adm-h3">Últimas tiradas</h3>
            {readings.length ? (
              <ul className="adm-list">
                {readings.map((r) => (
                  <li key={r.id}>
                    <strong>{r.spreadId}</strong>
                    {r.topic && <span className="adm-mute"> · {r.topic}</span>} · {r.cards?.length ?? 0} cartas
                    <span className="adm-mute adm-small"> · {fmtDate(r.createdAt)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="adm-mute adm-small">Ninguna.</p>
            )}

            <h3 className="adm-h3">Últimas visitas</h3>
            {trackError && <p className="adm-error">{trackError}</p>}
            {visits === null && !trackError && <p className="adm-mute adm-small">Cargando…</p>}
            {visits?.length === 0 && <p className="adm-mute adm-small">Ninguna medida: solo se registran si acepta la analítica.</p>}
            {!!visits?.length && (
              <ul className="adm-list">
                {visits.map((v) => (
                  <li key={v.id}>
                    <strong>{fmtDate(tsMs(v.start))}</strong>
                    <span className="adm-mute"> · {visitLabel(v)}</span>
                  </li>
                ))}
              </ul>
            )}

            <h3 className="adm-h3">Últimos eventos</h3>
            {!!events?.length ? (
              <ul className="adm-list adm-list--dense">
                {events.map((e) => (
                  <li key={e.id}>
                    <span className="adm-mute adm-small">{fmtDate(tsMs(e.ts))}</span> <strong>{e.name}</strong>
                    {e.screen && <span className="adm-mute"> · {e.screen}</span>}
                    {fmtProps(e.props) && <span className="adm-mute adm-small adm-mono"> · {fmtProps(e.props)}</span>}
                  </li>
                ))}
              </ul>
            ) : (
              events && <p className="adm-mute adm-small">Ninguno.</p>
            )}

            <p className="adm-mute adm-small">Las preguntas de las tiradas y el diario son privados y no se muestran aquí.</p>
          </>
        )}
      </div>
    </dialog>
  );
}

/** Plan de pago y renovación, tal como los guarda `recomputePremium`. */
function subscriptionLabel(u: UserDoc): string {
  const p = u.premium;
  if (!p?.active || !p.plan) return "—";
  const plan = p.plan === "yearly" ? "Anual" : "Mensual";
  if (!p.periodEnd) return plan;
  return `${plan} · ${p.cancelAtPeriodEnd ? "termina" : "se renueva"} el ${fmtDay(p.periodEnd)}`;
}

/** Respuesta de la bienvenida: `(saltado)` si no contestó, «—» si es de antes de que existiera la pregunta. */
function answer(v: string | string[] | null | undefined, kind: string): string {
  if (v === undefined) return "—";
  if (v === null || (Array.isArray(v) && !v.length)) return "No contestó";
  return (Array.isArray(v) ? v : [v]).map((x) => label(kind, x)).join(", ");
}

function acquisitionLabel(u: UserDoc): string {
  const a = u.acquisition;
  if (!a) return "—";
  const utm = [a.source, a.medium, a.campaign].filter(Boolean).join(" / ");
  return [utm || "(directo)", a.referrer, a.date].filter(Boolean).join(" · ");
}

function visitLabel(v: Visit): string {
  const start = tsMs(v.start);
  const last = tsMs(v.last);
  const parts = [
    start && last ? `${fmtSecs((last - start) / 1000)} (${fmtSecs(v.active ?? 0)} en uso)` : null,
    `${fmtNum(v.screens)} pantallas`,
    `${fmtNum(v.events)} eventos`,
    [v.platform, v.os].filter(Boolean).join("/"),
    v.lang,
    v.display ? label("display", v.display) : null,
    v.utm?.utm_source ? `desde ${[v.utm.utm_source, v.utm.utm_medium, v.utm.utm_campaign].filter(Boolean).join(" / ")}` : v.referrer ? `desde ${v.referrer}` : null,
    v.entry ? `entra en ${v.entry}` : null,
  ];
  return parts.filter(Boolean).join(" · ");
}

function Item({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div>
      <dt>{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}
