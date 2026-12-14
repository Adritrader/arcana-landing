"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { collection, doc, getDoc, getDocs, limit, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import * as actions from "./actions";
import { errorText, fmtDate, fmtDay, fmtNum, isPremiumLive, premiumLabel, type UserDoc } from "./format";

type Entitlement = { id: string; active: boolean; until: number | null; productId?: string; updatedAt?: number };
type Reading = { id: string; spreadId: string; topic: string | null; cards: unknown[]; moon?: string; createdAt: number };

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
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [premiumDays, setPremiumDays] = useState(1);
  const [dust, setDust] = useState("");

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
  }, [uid, onChanged]);

  useEffect(() => {
    ref.current?.showModal();
    setMsg(null);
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
  const grantDust = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number.parseInt(dust, 10);
    if (!Number.isInteger(amount) || amount === 0) return setMsg({ kind: "error", text: "Escribe una cantidad (negativa para restar)." });
    if (Math.abs(amount) > 100_000) return setMsg({ kind: "error", text: "Máximo 100 000 de una vez." });
    return run(`${amount > 0 ? "+" : ""}${amount} de polvo de estrellas.`, async () => {
      await actions.grantDust(uid, amount);
      setDust("");
    });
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
              <Item k="XP" v={fmtNum(user.xp)} />
              <Item k="Polvo" v={fmtNum(user.dust)} />
              <Item k="Consultas guardadas" v={fmtNum(user.credits ?? 0)} />
              <Item k="Racha" v={`${fmtNum(user.streak?.current)} (mejor ${fmtNum(user.streak?.best)})`} />
              <Item k="Último día" v={user.streak?.lastDate ?? "—"} />
              <Item k="Tiradas" v={fmtNum(user.stats?.readings)} />
              <Item k="Entradas de diario" v={fmtNum(user.stats?.journal)} />
              <Item k="Cartas descubiertas" v={`${fmtNum(user.discoveredCount)} / 78`} />
              <Item k="Logros" v={fmtNum(user.achievements?.length ?? 0)} />
              <Item k="Baraja" v={user.deckSelected ?? "—"} />
              <Item k="Idioma · zona" v={`${user.lang ?? "—"} · ${user.tz ?? "—"}`} />
              <Item k="Avisos" v={user.pushEnabled ? "Sí" : "No"} />
              <Item k="Alta" v={fmtDate(user.createdAt)} />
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
              <form className="adm-action" onSubmit={grantDust}>
                <span className="adm-small adm-mute">Polvo de estrellas</span>
                <div className="adm-row">
                  <input className="adm-input adm-input--num" type="number" step={1} placeholder="+100" value={dust} onChange={(e) => setDust(e.target.value)} aria-label="Cantidad de polvo" />
                  <button className="btn btn--ghost btn--sm" disabled={busy}>
                    Aplicar
                  </button>
                </div>
              </form>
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

            <h3 className="adm-h3">Movimientos de polvo</h3>
            {user.ledger?.length ? (
              <ul className="adm-list">
                {user.ledger.slice(0, 15).map((l, i) => (
                  <li key={i}>
                    <span className={l.dust >= 0 ? "adm-pos" : "adm-neg"}>
                      {l.dust > 0 ? "+" : ""}
                      {l.dust}
                    </span>{" "}
                    {l.item}
                    <span className="adm-mute adm-small"> · {fmtDate(l.at)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="adm-mute adm-small">Ninguno.</p>
            )}
            <p className="adm-mute adm-small">Las preguntas de las tiradas y el diario son privados y no se muestran aquí.</p>
          </>
        )}
      </div>
    </dialog>
  );
}

function Item({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div>
      <dt>{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}
