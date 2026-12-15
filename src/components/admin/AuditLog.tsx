"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { errorText, fmtDate } from "./format";

type Entry = { id: string; admin: string; uid: string; action: string; amount?: number; days?: number | null; at: number };

const describe = (e: Entry) => {
  if (e.action === "dust") return `${e.amount! > 0 ? "+" : ""}${e.amount} de polvo (mecánica retirada)`;
  if (e.action === "premium") return `Mistique+ ${e.days ? `${e.days} días` : "sin caducidad"}`;
  if (e.action === "revoke") return "Quitó Mistique+ regalado";
  return e.action;
};

/** Acciones hechas desde el panel (las escribe `actions.ts`). */
export function AuditLog() {
  const [rows, setRows] = useState<Entry[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getDocs(query(collection(db, "adminLog"), orderBy("at", "desc"), limit(100)))
      .then((s) => setRows(s.docs.map((d) => ({ id: d.id, ...d.data() }) as Entry)))
      .catch((e) => setError(errorText(e)));
  }, []);

  return (
    <section>
      <h1 className="adm-h1">Registro</h1>
      {error && <p className="adm-error">{error}</p>}
      <div className="adm-card adm-table-wrap">
        <table className="adm-table adm-table--static">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Acción</th>
              <th>Usuario</th>
              <th>Admin</th>
            </tr>
          </thead>
          <tbody>
            {rows?.map((e) => (
              <tr key={e.id}>
                <td className="adm-small">{fmtDate(e.at)}</td>
                <td>{describe(e)}</td>
                <td className="adm-mono adm-small">{e.uid}</td>
                <td className="adm-small adm-mute">{e.admin}</td>
              </tr>
            ))}
            {rows && !rows.length && (
              <tr>
                <td colSpan={4} className="adm-mute adm-empty">
                  Aún no hay acciones.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
