"use client";

import { useMemo, useState } from "react";
import { ALERT_GROUPS, ALERT_MARK, useAdmin, type AlertDoc } from "./context";
import { useUsers } from "./data";
import { errorText, fmtDate } from "./format";
import { ago } from "./metrics/types";
import { personName } from "./people";
import { Page, Problem } from "./ui";

/**
 * Avisos del servidor (functions/src/admin.ts del repo de la app): compras, renovaciones, pruebas
 * gratis, cancelaciones, cobros fallidos, reembolsos e hitos (usuarios, suscriptores, facturación,
 * récord de usuarios activos). Llegan solos mientras el panel está abierto.
 */
export function Alerts() {
  const { alerts, alertsError, unread, markRead, markAllRead, openUser } = useAdmin();
  const [group, setGroup] = useState<string>("all");
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const shown = useMemo(() => {
    const types = ALERT_GROUPS.find((g) => g.key === group)?.types;
    return (alerts ?? []).filter((a) => (!types || types.includes(a.type)) && (!onlyUnread || !a.read));
  }, [alerts, group, onlyUnread]);
  const people = useUsers(shown.map((a) => a.uid));

  const toggle = (a: AlertDoc) => markRead(a.id, !a.read).catch((e) => setError(errorText(e)));

  return (
    <Page
      title="Avisos"
      note="Llegan solos mientras el panel está abierto: también salen abajo a la derecha y en el título de la pestaña. Los hitos (100 usuarios, primer suscriptor, 1.000 € facturados, récord de usuarios activos…) se avisan una sola vez."
      actions={
        unread > 0 && (
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => markAllRead().catch((e) => setError(errorText(e)))}>
            Marcar todo como leído ({unread})
          </button>
        )
      }
    >
      <Problem error={alertsError ?? error} />
      <div className="adm-row viz-toolbar" role="group" aria-label="Qué avisos">
        <button type="button" className="adm-chip" aria-pressed={group === "all"} onClick={() => setGroup("all")}>
          Todos
        </button>
        {ALERT_GROUPS.map((g) => (
          <button key={g.key} type="button" className="adm-chip" aria-pressed={group === g.key} onClick={() => setGroup(g.key)}>
            {g.label}
          </button>
        ))}
        <label className="adm-small adm-check">
          <input type="checkbox" checked={onlyUnread} onChange={(e) => setOnlyUnread(e.target.checked)} /> Solo sin leer
        </label>
      </div>

      {alerts === null && <p className="adm-mute">Cargando…</p>}
      {alerts && !shown.length && (
        <div className="adm-card adm-empty">
          <p>{alerts.length ? "Ningún aviso con este filtro." : "Todavía no hay avisos."}</p>
          {!alerts.length && (
            <p className="adm-mute adm-small">
              Saldrán con la próxima compra, prueba gratis o cancelación (el webhook de Stripe tiene que enviar también <code>invoice.paid</code>,{" "}
              <code>invoice.payment_failed</code> y <code>charge.refunded</code>) y al llegar a cada hito.
            </p>
          )}
        </div>
      )}

      {shown.length > 0 && (
        <ul className="adm-alerts">
          {shown.map((a) => {
            const mark = ALERT_MARK[a.type] ?? { glyph: "•", tone: "info" };
            return (
              <li key={a.id} className={`adm-card${a.read ? " is-read" : ""}`}>
                <span className={`adm-mark adm-mark--${mark.tone}`} aria-hidden="true">
                  {mark.glyph}
                </span>
                <div className="adm-alerts__body">
                  <p>
                    <strong>{a.title}</strong>
                    {a.live === false && <span className="tag adm-tag--test">Pruebas</span>}
                  </p>
                  {a.body && <p className="adm-small adm-soft">{a.body}</p>}
                  <p className="adm-small adm-mute">
                    <time dateTime={new Date(a.at).toISOString()} title={fmtDate(a.at)}>
                      {ago(a.at)}
                    </time>
                    {a.uid && (
                      <>
                        {" · "}
                        <button type="button" className="adm-link" onClick={() => openUser(a.uid!)}>
                          {personName(people.get(a.uid)?.displayName, a.uid)}
                        </button>
                      </>
                    )}
                  </p>
                </div>
                <button type="button" className="adm-link adm-alerts__read" onClick={() => toggle(a)}>
                  {a.read ? "Marcar sin leer" : "Marcar leído"}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Page>
  );
}
