"use client";

import { useCallback, useEffect, useState } from "react";
import {
  collection, getDocs, limit, orderBy, query, startAfter, where,
  type DocumentSnapshot, type QueryConstraint,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { UserDetail } from "./UserDetail";
import { errorText, fmtDate, fmtNum, isPremiumLive, premiumLabel, type UserDoc } from "./format";

const PAGE = 25;
type Filter = "all" | "premium";

export function Users() {
  const [rows, setRows] = useState<UserDoc[]>([]);
  const [cursor, setCursor] = useState<DocumentSnapshot | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const load = useCallback(
    async (after: DocumentSnapshot | null) => {
      setLoading(true);
      setError(null);
      try {
        const cons: QueryConstraint[] = [];
        if (filter === "premium") cons.push(where("premium.active", "==", true));
        cons.push(orderBy("createdAt", "desc"));
        if (after) cons.push(startAfter(after));
        cons.push(limit(PAGE));
        const snap = await getDocs(query(collection(db, "users"), ...cons));
        const page = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as UserDoc);
        setRows((r) => (after ? [...r, ...page] : page));
        setCursor(snap.docs.at(-1) ?? null);
        setHasMore(snap.docs.length === PAGE);
      } catch (e) {
        setError(errorText(e));
      } finally {
        setLoading(false);
      }
    },
    [filter],
  );

  useEffect(() => {
    load(null);
  }, [load]);

  const onChanged = useCallback((u: UserDoc) => setRows((r) => r.map((x) => (x.id === u.id ? u : x))), []);

  // Desde el navegador no se puede consultar Firebase Auth: solo se busca por UID
  // (Firebase Console → Authentication lo muestra junto al email).
  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = search.trim();
    if (q) setSelected(q);
  };

  return (
    <section>
      <div className="adm-head">
        <h1 className="adm-h1">Usuarios</h1>
        <form className="adm-search" onSubmit={onSearch} role="search">
          <input
            className="adm-input"
            type="search"
            placeholder="UID"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Buscar por UID"
          />
          <button className="btn btn--ghost btn--sm">Abrir</button>
        </form>
      </div>

      <div className="adm-row adm-filters">
        {(["all", "premium"] as const).map((f) => (
          <button key={f} className="adm-chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f === "all" ? "Todos" : "Mistique+"}
          </button>
        ))}
      </div>

      {error && <p className="adm-error">{error}</p>}

      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Plan</th>
              <th className="adm-num">Racha</th>
              <th className="adm-num">Tiradas</th>
              <th className="adm-num">Diario</th>
              <th>Alta</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((u) => (
              <tr key={u.id} onClick={() => setSelected(u.id)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setSelected(u.id)}>
                <td>
                  <div className="adm-cell-main">{u.displayName || <span className="adm-mute">Sin nombre</span>}</div>
                  <div className="adm-mute adm-mono">{u.id}</div>
                </td>
                <td>
                  <span className={`tag ${isPremiumLive(u.premium) ? "tag--plus" : "tag--free"}`}>{premiumLabel(u.premium)}</span>
                </td>
                <td className="adm-num">{fmtNum(u.streak?.current)}</td>
                <td className="adm-num">{fmtNum(u.stats?.readings)}</td>
                <td className="adm-num">{fmtNum(u.stats?.journal)}</td>
                <td className="adm-small">{fmtDate(u.createdAt)}</td>
              </tr>
            ))}
            {!rows.length && !loading && (
              <tr>
                <td colSpan={6} className="adm-mute adm-empty">
                  No hay usuarios.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="adm-row adm-more">
        {loading && <span className="adm-mute">Cargando…</span>}
        {hasMore && !loading && (
          <button className="btn btn--ghost btn--sm" onClick={() => load(cursor)}>
            Cargar más
          </button>
        )}
      </div>

      {selected && <UserDetail uid={selected} onClose={() => setSelected(null)} onChanged={onChanged} />}
    </section>
  );
}
