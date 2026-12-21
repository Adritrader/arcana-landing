"use client";

import { useMemo } from "react";
import { collection, getCountFromServer } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Feed, useLiveEvents } from "./Activity";
import { ALERT_MARK, useAdmin } from "./context";
import {
  acquisitionOfVisit, byDay, defaultMode, isPaying, isTrial, loadBilling, loadMetrics, loadToday, loadUsers, mainCurrency, mrr, ofMode, reloadAll,
  useAcquisitions, useLoad, useUsers,
} from "./data";
import { BarList, Columns, Kpi } from "./metrics/charts";
import { addDays, ago, fmtMoney, fmtN, monthOf, today } from "./metrics/types";
import { countryOf, ORIGIN_KINDS, originOf, personName } from "./people";
import { Card, OriginChip, Page, Problem } from "./ui";

const C0 = "#338ced";
const DAYS = 30;

/** Portada del panel: hoy en directo y lo más importante de cada sección. */
export function Home() {
  const todayData = useLoad("today", loadToday);
  const metrics = useLoad("metrics", () => loadMetrics(100));
  const billing = useLoad("billing", loadBilling);
  const users = useLoad("users", loadUsers);
  const total = useLoad("usersCount", async () => (await getCountFromServer(collection(db, "users"))).data().count);
  const { alerts } = useAdmin();
  const live = useLiveEvents(40);

  const t = todayData.data;
  const yesterday = metrics.data?.find((d) => d.date === addDays(today(), -1));

  const b = billing.data ? ofMode(billing.data, defaultMode(billing.data)) : null;
  const cur = b ? mainCurrency(b) : "eur";
  const money = useMemo(() => {
    if (!b) return null;
    const month = monthOf(Date.now());
    const lastMonth = monthOf(Date.now() - 32 * 86_400_000);
    const sumMonth = (m: string) => b.payments.filter((p) => monthOf(p.at) === m).reduce((s, p) => s + p.amount, 0);
    return { paying: b.subs.filter(isPaying).length, trial: b.subs.filter(isTrial).length, mrr: mrr(b), month: sumMonth(month), lastMonth: sumMonth(lastMonth) };
  }, [b]);

  const dates = useMemo(() => Array.from({ length: DAYS }, (_, i) => addDays(today(), i - DAYS + 1)), []);
  const dau = useMemo(() => {
    const m = new Map((metrics.data ?? []).map((d) => [d.date, d.users.active]));
    return dates.map((d) => (d === today() ? t?.active ?? m.get(d) ?? null : m.get(d) ?? null));
  }, [dates, metrics.data, t]);
  const revenue = useMemo(() => {
    if (!b) return null;
    const g = byDay(b).gross;
    return dates.map((d) => (g.get(d) ?? 0) / 100);
  }, [b, dates]);

  const recentUsers = useMemo(() => users.data?.users ?? [], [users.data]);
  const origins = useMemo(() => {
    // Las cuentas de hoy aún no tienen la procedencia guardada (se escribe de noche): sale de su primera visita de hoy.
    const firstToday = new Map<string, ReturnType<typeof acquisitionOfVisit>>();
    for (const v of [...(t?.visits ?? [])].sort((a, b) => (a.start ?? 0) - (b.start ?? 0))) if (!firstToday.has(v.uid)) firstToday.set(v.uid, acquisitionOfVisit(v));
    const since = Date.now() - 30 * 86_400_000;
    const counts = new Map<string, number>();
    for (const u of recentUsers) {
      if ((u.createdAt ?? 0) < since) continue;
      const k = originOf(u.acquisition ?? firstToday.get(u.id)).kind;
      counts.set(k, (counts.get(k) ?? 0) + 1);
    }
    return ORIGIN_KINDS.map(([k, l]) => ({ key: k, label: l, value: counts.get(k) ?? 0 }));
  }, [recentUsers, t]);
  const countries = useMemo(() => {
    const counts = new Map<string, number>();
    for (const u of recentUsers) {
      const c = countryOf(u.tz)?.name ?? "Sin dato";
      counts.set(c, (counts.get(c) ?? 0) + 1);
    }
    return [...counts].map(([k, v]) => ({ key: k, label: k, value: v }));
  }, [recentUsers]);

  const newest = useMemo(() => recentUsers.slice(0, 8), [recentUsers]);
  const newestAcq = useAcquisitions(newest);
  const { openUser } = useAdmin();
  const alertUsers = useUsers((alerts ?? []).slice(0, 6).map((a) => a.uid));

  const busy = todayData.loading || metrics.loading || billing.loading || users.loading;

  return (
    <Page
      title="Inicio"
      note={t ? `Hoy en directo (actualizado ${ago(t.at)}). Los días anteriores salen del cálculo de cada noche.` : "Hoy en directo y lo más importante de cada sección."}
      actions={
        <button type="button" className="btn btn--ghost btn--sm" onClick={reloadAll} disabled={busy}>
          {busy ? "Cargando…" : "Actualizar"}
        </button>
      }
    >
      <Problem error={todayData.error} />
      <div className="viz-kpis">
        <Kpi label="Activos hoy" value={fmtN(t?.active)} hint={yesterday ? `Ayer: ${fmtN(yesterday.users.active)}` : "Con actividad hoy (hora de Madrid)"} />
        <Kpi label="Conectados ahora" value={fmtN(t?.now.length)} hint="App abierta en los últimos 5 min (con analítica)" />
        <Kpi label="Cuentas nuevas hoy" value={fmtN(t?.newUsers.length)} hint={yesterday ? `Ayer: ${fmtN(yesterday.users.new)}` : undefined} />
        <Kpi label="Usuarios en total" value={fmtN(total.data)} />
        <Kpi label="Suscriptores de pago" value={fmtN(money?.paying)} hint={money ? `Y ${fmtN(money.trial)} en la prueba gratis` : undefined} />
        <Kpi label="MRR" value={money ? fmtMoney(money.mrr, cur, true) : "—"} hint="Ingreso mensual recurrente" />
        <Kpi label="Ingresos este mes" value={money ? fmtMoney(money.month, cur) : "—"} hint={money ? `Mes pasado: ${fmtMoney(money.lastMonth, cur)}` : undefined} />
      </div>

      <div className="viz-cols">
        <Card title="Usuarios activos por día" note={`Últimos ${DAYS} días; hoy, hasta ahora.`} action={<a className="adm-link" href="#analiticas">Analíticas</a>}>
          <Columns label="Usuarios activos" dates={dates} values={dau} color={C0} partialLast />
        </Card>
        <Card title="Ingresos por día" note={`Cobros de Stripe, últimos ${DAYS} días (bruto).`} action={<a className="adm-link" href="#finanzas">Finanzas</a>}>
          {revenue ? <Columns label="Ingresos" dates={dates} values={revenue} color={C0} partialLast format={(n) => fmtMoney(n * 100, cur, true)} /> : <Problem error={billing.error} />}
        </Card>
      </div>

      <div className="viz-cols viz-cols--3">
        <Card title="Últimos avisos" action={<a className="adm-link" href="#avisos">Ver todos</a>}>
          {!alerts?.length ? (
            <p className="adm-mute adm-small">Ninguno todavía. Aquí salen las compras, las pruebas gratis, las cancelaciones y los hitos.</p>
          ) : (
            <ul className="adm-alerts adm-alerts--compact">
              {alerts.slice(0, 6).map((a) => (
                <li key={a.id} className={a.read ? "is-read" : undefined}>
                  <span className={`adm-mark adm-mark--${ALERT_MARK[a.type]?.tone ?? "info"}`} aria-hidden="true">
                    {ALERT_MARK[a.type]?.glyph ?? "•"}
                  </span>
                  <span>
                    <strong>{a.title}</strong>
                    <span className="adm-small adm-mute">
                      {" "}
                      · {ago(a.at)}
                      {a.uid && <> · {personName(alertUsers.get(a.uid)?.displayName, a.uid)}</>}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Cuentas nuevas" action={<a className="adm-link" href="#usuarios">Usuarios</a>}>
          <Problem error={users.error} />
          <ul className="adm-people">
            {newest.map((u) => (
              <li key={u.id}>
                <button type="button" className="adm-link" onClick={() => openUser(u.id)}>
                  {personName(u.displayName, u.id)}
                </button>
                <span className="adm-small adm-mute"> · {ago(u.createdAt)}</span>
                <div className="adm-row adm-small">
                  <OriginChip acquisition={newestAcq.get(u.id)} />
                  <span className="adm-mute">{countryOf(u.tz)?.name ?? ""}</span>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Ahora en la app" action={<a className="adm-link" href="#actividad">Toda la actividad</a>}>
          <Problem error={live.error} />
          {live.items && <Feed items={live.items.filter((i) => i.kind !== "tech").slice(0, 8)} compact />}
        </Card>
      </div>

      <div className="viz-cols">
        <Card title="De dónde llegan" note="Cuentas nuevas de los últimos 30 días, por procedencia de su primera visita.">
          <BarList rows={origins} />
        </Card>
        <Card title="Países" note={`De las ${fmtN(recentUsers.length)} cuentas más recientes, por la zona horaria de su dispositivo.`}>
          <BarList rows={countries} />
        </Card>
      </div>
    </Page>
  );
}
