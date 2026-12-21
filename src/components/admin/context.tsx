"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { collection, doc, limit, onSnapshot, orderBy, query, updateDoc, writeBatch } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { errorText } from "./format";

/**
 * Lo que comparten todas las secciones del panel:
 * - `openUser(uid)`: abre la ficha de un usuario (una sola, en AdminApp).
 * - Avisos (`adminAlerts`, functions/src/admin.ts del repo de la app) en directo: el contador sin leer
 *   va en el menú y en el título de la pestaña, y cada aviso nuevo sale unos segundos abajo a la derecha.
 */

export type AlertType = "purchase" | "renewal" | "trial_start" | "cancel" | "reactivate" | "ended" | "payment_failed" | "refund" | "milestone";

export type AlertDoc = {
  id: string;
  type: AlertType;
  title: string;
  body: string | null;
  uid: string | null;
  amount: number | null;
  currency: string | null;
  /** `false`: de pruebas de Stripe. */
  live: boolean | null;
  at: number;
  read: boolean;
};

/** Grupos de avisos para los filtros, con su marca. */
export const ALERT_GROUPS: { key: string; label: string; types: AlertType[] }[] = [
  { key: "money", label: "Compras", types: ["purchase", "renewal"] },
  { key: "trial", label: "Pruebas gratis", types: ["trial_start"] },
  { key: "churn", label: "Cancelaciones", types: ["cancel", "ended", "reactivate"] },
  { key: "problem", label: "Cobros fallidos y reembolsos", types: ["payment_failed", "refund"] },
  { key: "milestone", label: "Hitos", types: ["milestone"] },
];

export const ALERT_MARK: Record<AlertType, { glyph: string; tone: "good" | "info" | "warn" | "bad" | "star" }> = {
  purchase: { glyph: "€", tone: "good" },
  renewal: { glyph: "↻", tone: "good" },
  trial_start: { glyph: "◷", tone: "info" },
  reactivate: { glyph: "↺", tone: "good" },
  cancel: { glyph: "✕", tone: "warn" },
  ended: { glyph: "■", tone: "warn" },
  payment_failed: { glyph: "!", tone: "bad" },
  refund: { glyph: "↩", tone: "bad" },
  milestone: { glyph: "★", tone: "star" },
};

type Ctx = {
  openUser: (uid: string) => void;
  alerts: AlertDoc[] | null;
  alertsError: string | null;
  unread: number;
  markRead: (id: string, read?: boolean) => Promise<void>;
  markAllRead: () => Promise<void>;
};

const AdminCtx = createContext<Ctx | null>(null);

export function useAdmin(): Ctx {
  const c = useContext(AdminCtx);
  if (!c) throw new Error("useAdmin fuera de AdminProvider");
  return c;
}

const TOAST_MS = 9000;

export function AdminProvider({ openUser, children }: { openUser: (uid: string) => void; children: React.ReactNode }) {
  const [alerts, setAlerts] = useState<AlertDoc[] | null>(null);
  const [alertsError, setAlertsError] = useState<string | null>(null);
  const [toasts, setToasts] = useState<AlertDoc[]>([]);
  const first = useRef(true);

  useEffect(() => {
    const q = query(collection(db, "adminAlerts"), orderBy("at", "desc"), limit(200));
    return onSnapshot(
      q,
      (snap) => {
        setAlerts(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as AlertDoc));
        setAlertsError(null);
        // Los que llegan con el panel abierto (no los que ya estaban al abrirlo).
        if (!first.current) {
          const fresh = snap
            .docChanges()
            .filter((c) => c.type === "added" && !c.doc.metadata.hasPendingWrites)
            .map((c) => ({ id: c.doc.id, ...c.doc.data() }) as AlertDoc)
            .filter((a) => !a.read);
          if (fresh.length) setToasts((t) => [...fresh, ...t].slice(0, 4));
        }
        first.current = false;
      },
      (e) => {
        setAlertsError(errorText(e));
        setAlerts((a) => a ?? []);
      },
    );
  }, []);

  useEffect(() => {
    if (!toasts.length) return;
    const t = setTimeout(() => setToasts((list) => list.slice(0, -1)), TOAST_MS);
    return () => clearTimeout(t);
  }, [toasts]);

  const unread = alerts?.filter((a) => !a.read).length ?? 0;

  useEffect(() => {
    document.title = unread ? `(${unread}) Mistique — Admin` : "Mistique — Admin";
  }, [unread]);

  const markRead = useCallback((id: string, read = true) => updateDoc(doc(db, "adminAlerts", id), { read }), []);
  const markAllRead = useCallback(async () => {
    const ids = (alerts ?? []).filter((a) => !a.read).map((a) => a.id);
    for (let i = 0; i < ids.length; i += 400) {
      const batch = writeBatch(db);
      ids.slice(i, i + 400).forEach((id) => batch.update(doc(db, "adminAlerts", id), { read: true }));
      await batch.commit();
    }
  }, [alerts]);

  const value = useMemo(() => ({ openUser, alerts, alertsError, unread, markRead, markAllRead }), [openUser, alerts, alertsError, unread, markRead, markAllRead]);

  return (
    <AdminCtx.Provider value={value}>
      {children}
      <div className="adm-toasts" role="status" aria-live="polite">
        {toasts.map((a) => (
          <a key={a.id} className={`adm-toast adm-toast--${ALERT_MARK[a.type]?.tone ?? "info"}`} href="#avisos" onClick={() => setToasts((t) => t.filter((x) => x.id !== a.id))}>
            <span className="adm-mark" aria-hidden="true">
              {ALERT_MARK[a.type]?.glyph ?? "•"}
            </span>
            <span>
              <strong>{a.title}</strong>
              {a.body && <span className="adm-small adm-mute"> {a.body}</span>}
            </span>
          </a>
        ))}
      </div>
    </AdminCtx.Provider>
  );
}
