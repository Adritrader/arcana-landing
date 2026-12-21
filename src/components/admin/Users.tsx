"use client";

import { useMemo, useState } from "react";
import { useAdmin } from "./context";
import { loadMoreUsers, loadUsers, useAcquisitions, useLoad, USERS_PAGE } from "./data";
import { fmtDay, fmtNum, isPremiumLive, premiumLabel, type UserDoc } from "./format";
import { fmtN, label, shortDay } from "./metrics/types";
import { countryOf, deviceOf, ORIGIN_KINDS, originOf, personName, type OriginKind } from "./people";
import { DeviceText, OriginChip, Page, Problem, Refresh } from "./ui";

/**
 * Todas las cuentas, con de dónde llegaron (web o directo a la app, buscadores, redes…), dispositivo,
 * país, actividad y plan. Se leen las `USERS_PAGE` más recientes; los filtros y la búsqueda van sobre ellas.
 */

const SHOW = 50;
type Plan = "all" | "plus" | "free";
type DeviceFilter = "all" | "mobile" | "desktop" | "installed";

export function Users() {
  const { data, error, loading, reload } = useLoad("users", loadUsers);
  const [extra, setExtra] = useState<UserDoc[]>([]);
  const [cursor, setCursor] = useState<{ last: unknown; more: boolean } | null>(null);
  const [moreError, setMoreError] = useState<unknown>(null);
  const [search, setSearch] = useState("");
  const [origin, setOrigin] = useState<OriginKind | "all">("all");
  const [country, setCountry] = useState("all");
  const [plan, setPlan] = useState<Plan>("all");
  const [device, setDevice] = useState<DeviceFilter>("all");
  const [show, setShow] = useState(SHOW);
  const { openUser } = useAdmin();

  const all = useMemo(() => [...(data?.users ?? []), ...extra], [data, extra]);
  const more = cursor ? cursor.more : !!data?.more;

  // Procedencia de cada cuenta (guardada o de su primera visita). Solo se piden las que se ven.
  const filteredBase = useMemo(() => {
    const q = search.trim().toLowerCase();
    return all.filter((u) => {
      if (q && !u.id.toLowerCase().includes(q) && !(u.displayName ?? "").toLowerCase().includes(q)) return false;
      if (country !== "all" && (countryOf(u.tz)?.code ?? "none") !== country) return false;
      if (plan === "plus" && !isPremiumLive(u.premium)) return false;
      if (plan === "free" && isPremiumLive(u.premium)) return false;
      return true;
    });
  }, [all, search, country, plan]);

  const acq = useAcquisitions(origin === "all" && device === "all" ? filteredBase.slice(0, show) : filteredBase);

  const rows = useMemo(
    () =>
      filteredBase.filter((u) => {
        const a = acq.get(u.id);
        if (origin !== "all" && originOf(a).kind !== origin) return false;
        if (device !== "all") {
          const d = deviceOf(u.activity?.device ?? a);
          if (!d) return false;
          if (device === "installed" && !d.installed) return false;
          if (device === "mobile" && d.mobile !== true) return false;
          if (device === "desktop" && d.mobile !== false) return false;
        }
        return true;
      }),
    [filteredBase, acq, origin, device],
  );

  // Resumen: de las cuentas cargadas, cuántas por procedencia.
  const summary = useMemo(() => {
    const n = new Map<OriginKind, number>();
    for (const u of all) {
      const k = originOf(acq.get(u.id) ?? u.acquisition).kind;
      n.set(k, (n.get(k) ?? 0) + 1);
    }
    return n;
  }, [all, acq]);

  const countries = useMemo(() => {
    const n = new Map<string, { name: string; count: number }>();
    for (const u of all) {
      const c = countryOf(u.tz);
      const code = c?.code ?? "none";
      n.set(code, { name: c?.name ?? "Sin dato", count: (n.get(code)?.count ?? 0) + 1 });
    }
    return [...n].sort((a, b) => b[1].count - a[1].count);
  }, [all]);

  const loadMore = async () => {
    const after = (cursor?.last ?? data?.last) as Parameters<typeof loadMoreUsers>[0] | null;
    if (!after) return;
    setMoreError(null);
    try {
      const r = await loadMoreUsers(after);
      setExtra((x) => [...x, ...r.users]);
      setCursor({ last: r.last, more: r.more });
    } catch (e) {
      setMoreError(e);
    }
  };

  return (
    <Page
      title="Usuarios"
      note={
        <>
          «Llegó desde» es la procedencia de su primera visita medida: <strong>Web</strong> si entró por mistiquetarot.com, <strong>Directo a la app</strong> si
          abrió app.mistiquetarot.com sin pasar por otra web. Solo se sabe de quien aceptó la analítica; si no, «Sin datos» (y en su ficha, lo que contestó en
          la bienvenida). El país sale de la zona horaria del dispositivo.
        </>
      }
      actions={
        <Refresh
          busy={loading}
          onClick={() => {
            setExtra([]);
            setCursor(null);
            reload();
          }}
        />
      }
    >
      <Problem error={error ?? moreError} />

      <dl className="viz-facts adm-summary">
        <div>
          <dt>Cuentas cargadas</dt>
          <dd>{fmtN(all.length)}</dd>
        </div>
        {ORIGIN_KINDS.filter(([k]) => summary.get(k)).map(([k, l]) => (
          <div key={k}>
            <dt>{l}</dt>
            <dd>{fmtN(summary.get(k))}</dd>
          </div>
        ))}
      </dl>

      <div className="adm-row viz-toolbar adm-filters">
        <input className="adm-input" type="search" placeholder="Nombre o UID" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Buscar por nombre o UID" />
        <select className="adm-input" value={origin} onChange={(e) => setOrigin(e.target.value as OriginKind | "all")} aria-label="Llegó desde">
          <option value="all">Llegó desde: todas</option>
          {ORIGIN_KINDS.map(([k, l]) => (
            <option key={k} value={k}>
              {l}
            </option>
          ))}
        </select>
        <select className="adm-input" value={country} onChange={(e) => setCountry(e.target.value)} aria-label="País">
          <option value="all">País: todos</option>
          {countries.map(([code, c]) => (
            <option key={code} value={code}>
              {c.name} ({c.count})
            </option>
          ))}
        </select>
        <select className="adm-input" value={device} onChange={(e) => setDevice(e.target.value as DeviceFilter)} aria-label="Dispositivo">
          <option value="all">Dispositivo: todos</option>
          <option value="mobile">Móvil</option>
          <option value="desktop">Ordenador</option>
          <option value="installed">App instalada</option>
        </select>
        <div className="adm-row" role="group" aria-label="Plan">
          {(
            [
              ["all", "Todos"],
              ["plus", "Mistique+"],
              ["free", "Gratis"],
            ] as const
          ).map(([k, l]) => (
            <button key={k} type="button" className="adm-chip" aria-pressed={plan === k} onClick={() => setPlan(k)}>
              {l}
            </button>
          ))}
        </div>
      </div>

      <p className="adm-small adm-mute">
        {fmtN(rows.length)} {rows.length === 1 ? "cuenta" : "cuentas"}
        {rows.length !== all.length && ` de ${fmtN(all.length)}`}. Pulsa una fila para ver su ficha y todo lo que ha hecho.
      </p>

      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th scope="col">Usuario</th>
              <th scope="col">Llegó desde</th>
              <th scope="col">Dispositivo</th>
              <th scope="col">País</th>
              <th scope="col">Alta</th>
              <th scope="col">Última vez</th>
              <th scope="col" className="adm-num">
                Tiradas
              </th>
              <th scope="col">Plan</th>
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, show).map((u) => {
              const a = acq.get(u.id);
              return (
                <tr key={u.id} onClick={() => openUser(u.id)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && openUser(u.id)}>
                  <td>
                    <div className="adm-cell-main">{personName(u.displayName, u.id)}</div>
                    <div className="adm-mute adm-small">{[u.lang?.toUpperCase(), u.onboarding?.heardFrom && `dice: ${label("heardFrom", u.onboarding.heardFrom)}`].filter(Boolean).join(" · ")}</div>
                  </td>
                  <td>
                    <OriginChip acquisition={a} />
                  </td>
                  <td className="adm-small">
                    <DeviceText device={u.activity?.device ?? a} />
                  </td>
                  <td className="adm-small">{countryOf(u.tz)?.name ?? <span className="adm-mute">—</span>}</td>
                  <td className="adm-small">{fmtDay(u.createdAt)}</td>
                  <td className="adm-small">
                    {u.activity?.lastActive ? shortDay(u.activity.lastActive) : u.streak?.lastDate ? shortDay(u.streak.lastDate) : "—"}
                    {u.activity?.days ? <span className="adm-mute"> · {fmtNum(u.activity.days)} días</span> : null}
                  </td>
                  <td className="adm-num">{fmtNum(u.stats?.readings)}</td>
                  <td>
                    <span className={`tag ${isPremiumLive(u.premium) ? "tag--plus" : "tag--free"}`}>{premiumLabel(u.premium)}</span>
                  </td>
                </tr>
              );
            })}
            {!rows.length && !loading && (
              <tr>
                <td colSpan={8} className="adm-mute adm-empty">
                  Ninguna cuenta con estos filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="adm-row adm-more">
        {loading && <span className="adm-mute">Cargando…</span>}
        {rows.length > show && (
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => setShow((s) => s + SHOW)}>
            Ver {Math.min(SHOW, rows.length - show)} más
          </button>
        )}
        {more && (
          <button type="button" className="btn btn--ghost btn--sm" onClick={loadMore}>
            Cargar {fmtN(USERS_PAGE)} cuentas más antiguas
          </button>
        )}
      </div>
    </Page>
  );
}
