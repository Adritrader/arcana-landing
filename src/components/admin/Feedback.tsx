"use client";

import { useCallback, useEffect, useState } from "react";
import {
  collection, getDocs, limit, orderBy, query, startAfter, where,
  type DocumentSnapshot, type QueryConstraint,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { setFeedbackRead } from "./actions";
import { errorText, fmtDate } from "./format";

const PAGE = 30;
const KINDS = [
  { id: "all", label: "Todas" },
  { id: "bug", label: "Errores" },
  { id: "idea", label: "Ideas" },
  { id: "love", label: "Me encanta" },
  { id: "other", label: "Otras" },
] as const;
type Kind = (typeof KINDS)[number]["id"];

type Item = {
  id: string;
  uid: string;
  kind: string;
  rating: number | null;
  areas: string[];
  text: string;
  lang: string | null;
  platform: string | null;
  createdAt: number;
  read?: boolean;
};

export function Feedback() {
  const [kind, setKind] = useState<Kind>("all");
  const [items, setItems] = useState<Item[]>([]);
  const [cursor, setCursor] = useState<DocumentSnapshot | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(
    async (after: DocumentSnapshot | null) => {
      setLoading(true);
      setError(null);
      try {
        const cons: QueryConstraint[] = [];
        if (kind !== "all") cons.push(where("kind", "==", kind));
        cons.push(orderBy("createdAt", "desc"));
        if (after) cons.push(startAfter(after));
        cons.push(limit(PAGE));
        const snap = await getDocs(query(collection(db, "feedback"), ...cons));
        const page = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Item);
        setItems((i) => (after ? [...i, ...page] : page));
        setCursor(snap.docs.at(-1) ?? null);
        setHasMore(snap.docs.length === PAGE);
      } catch (e) {
        setError(errorText(e));
      } finally {
        setLoading(false);
      }
    },
    [kind],
  );

  useEffect(() => {
    load(null);
  }, [load]);

  const toggleRead = async (it: Item) => {
    const read = !it.read;
    setItems((all) => all.map((x) => (x.id === it.id ? { ...x, read } : x)));
    try {
      await setFeedbackRead(it.id, read);
    } catch (e) {
      setItems((all) => all.map((x) => (x.id === it.id ? { ...x, read: !read } : x)));
      setError(errorText(e));
    }
  };

  return (
    <section>
      <h1 className="adm-h1">Opiniones</h1>
      <div className="adm-row adm-filters">
        {KINDS.map((k) => (
          <button key={k.id} className="adm-chip" aria-pressed={kind === k.id} onClick={() => setKind(k.id)}>
            {k.label}
          </button>
        ))}
      </div>
      {error && <p className="adm-error">{error}</p>}

      <ul className="adm-feed">
        {items.map((it) => (
          <li key={it.id} className={`adm-card adm-feed__item${it.read ? " is-read" : ""}`}>
            <div className="adm-feed__meta">
              <span className={`tag ${it.kind === "bug" ? "adm-tag--danger" : it.kind === "love" ? "tag--plus" : "tag--moon"}`}>{it.kind}</span>
              {it.rating && <span className="adm-stars" aria-label={`${it.rating} de 5`}>{"★".repeat(it.rating)}{"☆".repeat(5 - it.rating)}</span>}
              {it.areas?.map((a) => (
                <span key={a} className="pill pill--lilac">
                  {a}
                </span>
              ))}
              <span className="adm-mute adm-small">
                {fmtDate(it.createdAt)} · {it.lang ?? "—"} · {it.platform ?? "—"}
              </span>
            </div>
            <p className="adm-feed__text">{it.text || <span className="adm-mute">Sin texto.</span>}</p>
            <div className="adm-row">
              <span className="adm-mute adm-small adm-mono">{it.uid}</span>
              <button className="btn btn--ghost btn--sm" onClick={() => toggleRead(it)}>
                {it.read ? "Marcar no leída" : "Marcar leída"}
              </button>
            </div>
          </li>
        ))}
        {!items.length && !loading && <li className="adm-mute adm-empty">No hay opiniones.</li>}
      </ul>

      <div className="adm-row adm-more">
        {loading && <span className="adm-mute">Cargando…</span>}
        {hasMore && !loading && (
          <button className="btn btn--ghost btn--sm" onClick={() => load(cursor)}>
            Cargar más
          </button>
        )}
      </div>
    </section>
  );
}
