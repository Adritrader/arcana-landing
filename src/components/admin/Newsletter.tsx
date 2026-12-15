"use client";

import { useEffect, useState } from "react";
import { collection, deleteDoc, doc, getDocs, limit, orderBy, query, type Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { errorText, fmtDate } from "./format";

type Sub = { id: string; email: string; lang: string; at: number | null };

/** CSV sin repetidos (se queda con la primera alta de cada email). */
function toCsv(rows: Sub[]): string {
  const seen = new Set<string>();
  const lines = ["email,lang,subscribed_at"];
  for (const r of [...rows].reverse()) {
    if (seen.has(r.email)) continue;
    seen.add(r.email);
    lines.push([r.email, r.lang, r.at ? new Date(r.at).toISOString() : ""].map((v) => `"${v.replace(/"/g, '""')}"`).join(","));
  }
  return lines.join("\n");
}

/** Altas de la newsletter (las crea el formulario de `/newsletter/`). Borrar = dar de baja. */
export function Newsletter() {
  const [rows, setRows] = useState<Sub[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getDocs(query(collection(db, "newsletter"), orderBy("at", "desc"), limit(5000)))
      .then((s) =>
        setRows(
          s.docs.map((d) => {
            const v = d.data() as { email?: string; lang?: string; at?: Timestamp };
            return { id: d.id, email: v.email ?? "", lang: v.lang ?? "", at: v.at?.toMillis() ?? null };
          }),
        ),
      )
      .catch((e) => setError(errorText(e)));
  }, []);

  const download = () => {
    if (!rows) return;
    const url = URL.createObjectURL(new Blob([toCsv(rows)], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `newsletter-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const remove = async (s: Sub) => {
    if (!confirm(`¿Dar de baja a ${s.email}?`)) return;
    try {
      // Borra todas las altas de ese email, por si se apuntó más de una vez.
      const same = rows!.filter((r) => r.email === s.email);
      await Promise.all(same.map((r) => deleteDoc(doc(db, "newsletter", r.id))));
      setRows(rows!.filter((r) => r.email !== s.email));
    } catch (e) {
      setError(errorText(e));
    }
  };

  const unique = rows ? new Set(rows.map((r) => r.email)).size : 0;

  return (
    <section>
      <div className="adm-row adm-row--between">
        <h1 className="adm-h1">Newsletter {rows && <span className="adm-mute adm-small">· {unique} emails</span>}</h1>
        <button className="btn btn--ghost btn--sm" onClick={download} disabled={!rows?.length}>
          Descargar CSV
        </button>
      </div>
      {error && <p className="adm-error">{error}</p>}
      <div className="adm-card adm-table-wrap">
        <table className="adm-table adm-table--static">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Email</th>
              <th>Idioma</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows?.map((s) => (
              <tr key={s.id}>
                <td className="adm-small">{fmtDate(s.at)}</td>
                <td>{s.email}</td>
                <td className="adm-small adm-mute">{s.lang}</td>
                <td>
                  <button className="btn btn--ghost btn--sm" onClick={() => remove(s)}>
                    Dar de baja
                  </button>
                </td>
              </tr>
            ))}
            {rows && !rows.length && (
              <tr>
                <td colSpan={4} className="adm-mute adm-empty">
                  Aún no hay altas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
