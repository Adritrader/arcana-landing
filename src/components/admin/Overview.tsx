"use client";

import { useEffect, useState } from "react";
import { collection, getCountFromServer, query, where, type Query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { errorText, fmtNum } from "./format";

const DAY = 86_400_000;

const users = collection(db, "users");
const STATS: { id: string; label: string; q: () => Query }[] = [
  { id: "users", label: "Usuarios", q: () => users },
  { id: "new7", label: "Nuevos (7 días)", q: () => query(users, where("createdAt", ">=", Date.now() - 7 * DAY)) },
  { id: "new30", label: "Nuevos (30 días)", q: () => query(users, where("createdAt", ">=", Date.now() - 30 * DAY)) },
  { id: "premium", label: "Mistique+ activos", q: () => query(users, where("premium.active", "==", true)) },
  { id: "push", label: "Con avisos activados", q: () => query(users, where("pushEnabled", "==", true)) },
  { id: "feedback", label: "Opiniones", q: () => collection(db, "feedback") },
  { id: "purchases", label: "Compras de polvo", q: () => collection(db, "purchases") },
];

export function Overview() {
  const [counts, setCounts] = useState<Record<string, number | null>>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    for (const s of STATS) {
      getCountFromServer(s.q())
        .then((r) => alive && setCounts((c) => ({ ...c, [s.id]: r.data().count })))
        .catch((e) => {
          if (!alive) return;
          setCounts((c) => ({ ...c, [s.id]: null }));
          setError(errorText(e));
        });
    }
    return () => {
      alive = false;
    };
  }, []);

  const total = counts.users;
  const premium = counts.premium;
  const conversion = total && typeof premium === "number" ? ((premium / total) * 100).toFixed(1) + " %" : "—";

  return (
    <section>
      <h1 className="adm-h1">Resumen</h1>
      {error && <p className="adm-error">{error}</p>}
      <div className="adm-stats">
        {STATS.map((s) => (
          <div key={s.id} className="adm-card adm-stat">
            <span className="adm-stat__label">{s.label}</span>
            <strong className="adm-stat__value">{s.id in counts ? fmtNum(counts[s.id]) : "…"}</strong>
          </div>
        ))}
        <div className="adm-card adm-stat">
          <span className="adm-stat__label">Conversión a Mistique+</span>
          <strong className="adm-stat__value">{conversion}</strong>
        </div>
      </div>
      <p className="adm-mute adm-small">
        «Mistique+ activos» cuenta los perfiles con <code>premium.active</code>; una suscripción caducada sigue contando hasta que
        llegue el siguiente webhook. La actividad diaria y los embudos están en PostHog / GA4.
      </p>
    </section>
  );
}
