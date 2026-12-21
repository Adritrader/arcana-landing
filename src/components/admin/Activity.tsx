"use client";

import { useCallback, useEffect, useState } from "react";
import { collectionGroup, getDocs, limit, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { UserDetail } from "./UserDetail";
import { errorText, fmtDate, fmtProps, tsMs } from "./format";

type Row = { id: string; uid: string | null; name: string; ts: number | null; screen: string | null; props: unknown };

const noop = () => {};

/**
 * Últimos eventos de todos los usuarios (`users/{uid}/events`, consulta de grupo de colecciones).
 * Solo de quien aceptó la analítica. La regla y el índice los despliega el repo de la app.
 */
export function Activity() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const snap = await getDocs(query(collectionGroup(db, "events"), orderBy("ts", "desc"), limit(50)));
      setRows(
        snap.docs.map((d) => {
          const e = d.data();
          return { id: d.id, uid: d.ref.parent.parent?.id ?? null, name: String(e.name ?? ""), ts: tsMs(e.ts), screen: e.screen ?? null, props: e.props };
        }),
      );
    } catch (e) {
      setError(errorText(e));
      setRows((r) => r ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <section>
      <div className="adm-head">
        <h1 className="adm-h1">Actividad</h1>
        <button type="button" className="btn btn--ghost btn--sm" disabled={loading} onClick={load}>
          Actualizar
        </button>
      </div>
      <p className="adm-mute adm-small">Los 50 últimos eventos de la app, de quien aceptó la analítica. Pulsa una fila para abrir la ficha.</p>
      {error && <p className="adm-error">{error}</p>}
      {rows === null && <p className="adm-mute">Cargando…</p>}
      {rows?.length === 0 && !error && <p className="adm-card adm-empty adm-mute">Todavía no hay eventos.</p>}
      {!!rows?.length && (
        <div className="adm-card adm-table-wrap" style={{ opacity: loading ? 0.5 : 1 }}>
          <table className="adm-table">
            <thead>
              <tr>
                <th scope="col">Hora</th>
                <th scope="col">Evento</th>
                <th scope="col">Pantalla</th>
                <th scope="col">Detalles</th>
                <th scope="col">Usuario</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={`${r.uid}/${r.id}`} onClick={() => r.uid && setSelected(r.uid)}>
                  <td className="adm-small">{fmtDate(r.ts)}</td>
                  <td className="adm-cell-main">{r.name}</td>
                  <td className="adm-small">{r.screen ?? "—"}</td>
                  <td className="adm-small adm-mono">{fmtProps(r.props, 90) || "—"}</td>
                  <td>
                    {r.uid ? (
                      <button
                        type="button"
                        className="adm-link adm-mono"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelected(r.uid);
                        }}
                      >
                        {r.uid.slice(0, 8)}…
                      </button>
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {selected && <UserDetail uid={selected} onClose={() => setSelected(null)} onChanged={noop} />}
    </section>
  );
}
