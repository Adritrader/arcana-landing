"use client";

import { useMemo, useState } from "react";
import { useAdmin } from "./context";
import {
  defaultMode, historyByDay, isPaying, isTrial, lastPaymentBySub, loadBilling, loadMetrics, loadUsers, mainCurrency, monthlyValue, ofMode, subState,
  useLoad, useUsers, type SubDoc,
} from "./data";
import { fmtDay, isPremiumLive, premiumLabel } from "./format";
import { BarList, FunnelBars, Kpi, Legend, LineChart } from "./metrics/charts";
import { addDays, fmtMoney, fmtN, fmtPct, label, ratio, sum, sumCounts, today } from "./metrics/types";
import { personName } from "./people";
import { Card, ModeSwitch, Page, Problem, Refresh } from "./ui";
import { SyncStripe } from "./Finance";

const C = ["#338ced", "#e76624"] as const;
const DAYS = 90;
const PLAN = { yearly: "Anual", monthly: "Mensual" } as const;

type Filter = "live" | "trial" | "paying" | "cancelling" | "ended" | "all";
const FILTERS: [Filter, string][] = [
  ["live", "Vivas"],
  ["paying", "De pago"],
  ["trial", "En prueba"],
  ["cancelling", "Cancelarán"],
  ["ended", "Terminadas"],
  ["all", "Todas"],
];

/** Mistique+: quién paga, quién está en la prueba gratis, conversiones, cancelaciones y el paywall. */
export function Monetization() {
  const billing = useLoad("billing", loadBilling);
  const metrics = useLoad("metrics", () => loadMetrics(100));
  const users = useLoad("users", loadUsers);
  const [mode, setMode] = useState<boolean | null>(null);
  const [filter, setFilter] = useState<Filter>("live");
  const { openUser } = useAdmin();

  const all = billing.data;
  const live = mode ?? (all ? defaultMode(all) : true);
  const b = all ? ofMode(all, live) : null;
  const cur = b ? mainCurrency(b) : "eur";

  const stats = useMemo(() => {
    if (!b) return null;
    const now = Date.now();
    const paidSubs = new Set(b.payments.map((p) => p.subscription).filter(Boolean) as string[]);
    const paying = b.subs.filter(isPaying);
    const trials = b.subs.filter((s) => s.trialStart != null);
    const trialsDone = trials.filter((s) => s.trialEnd != null && s.trialEnd <= now);
    const converted = trialsDone.filter((s) => paidSubs.has(s.id));
    const since = now - 30 * 86_400_000;
    const churned = b.subs.filter((s) => s.endedAt != null && s.endedAt >= since && paidSubs.has(s.id));
    const startHist = historyByDay(b, [addDays(today(), -30)])[0];
    return {
      paying: paying.length,
      yearly: paying.filter((s) => s.plan === "yearly").length,
      monthly: paying.filter((s) => s.plan === "monthly").length,
      trial: b.subs.filter((s) => isTrial(s) && !s.cancelAtPeriodEnd).length,
      trialCancelled: b.subs.filter((s) => isTrial(s) && s.cancelAtPeriodEnd).length,
      cancelling: b.subs.filter((s) => isPaying(s) && s.cancelAtPeriodEnd).length,
      pastDue: b.subs.filter((s) => s.status === "past_due").length,
      trialsDone: trialsDone.length,
      converted: converted.length,
      churned: churned.length,
      churnRate: ratio(churned.length, startHist.paying),
    };
  }, [b]);

  const dates = useMemo(() => Array.from({ length: DAYS }, (_, i) => addDays(today(), i - DAYS + 1)), []);
  const history = useMemo(() => (b ? historyByDay(b, dates) : null), [b, dates]);

  const promo = useMemo(() => (users.data?.users ?? []).filter((u) => u.premium?.source === "promo" && isPremiumLive(u.premium)), [users.data]);

  const last = useMemo(() => (b ? lastPaymentBySub(b.payments) : new Map()), [b]);
  const paidBySub = useMemo(() => {
    const m = new Map<string, number>();
    for (const p of b?.payments ?? []) if (p.subscription) m.set(p.subscription, (m.get(p.subscription) ?? 0) + p.amount);
    return m;
  }, [b]);
  const rows = useMemo(
    () =>
      (b?.subs ?? [])
        .filter((s) => {
          const k = subState(s).key;
          if (filter === "all") return true;
          if (filter === "live") return k !== "ended" && k !== "other";
          if (filter === "paying") return k === "paying" || k === "past_due" || (k === "cancelling" && s.status !== "trialing");
          if (filter === "trial") return s.status === "trialing";
          return k === filter;
        })
        .sort((x, y) => y.created - x.created),
    [b, filter],
  );
  const people = useUsers(rows.slice(0, 200).map((s) => s.uid));

  // Paywall de los últimos 30 días (de las métricas diarias, solo con analítica).
  const pay = useMemo(() => {
    const days = (metrics.data ?? []).filter((d) => d.date > addDays(today(), -30));
    return {
      viewers: sum(days.map((d) => d.paywall.viewers)),
      starts: sum(days.map((d) => d.paywall.starts)),
      successes: sum(days.map((d) => d.paywall.successes)),
      reasons: sumCounts(days.map((d) => d.paywall.byReason)),
      products: sumCounts(days.map((d) => d.paywall.byProduct)),
    };
  }, [metrics.data]);

  const empty = all && !all.subs.length && !all.payments.length;

  return (
    <Page
      title="Monetización"
      note="Suscripciones a Mistique+ según Stripe (copia que guarda el servidor con cada cambio). La prueba gratis de 7 días es solo del plan anual."
      actions={
        <>
          {all && <ModeSwitch live={live} onChange={setMode} hasTest={all.subs.some((s) => !s.live) || all.payments.some((p) => !p.live)} hasLive={all.subs.some((s) => s.live) || all.payments.some((p) => p.live)} />}
          <Refresh busy={billing.loading} onClick={billing.reload} />
        </>
      }
    >
      <Problem error={billing.error} />
      {!live && <p className="adm-ok adm-small">Viendo datos de pruebas de Stripe (no son ventas reales).</p>}
      {empty && (
        <div className="adm-card adm-empty">
          <p>Aún no hay suscripciones guardadas.</p>
          <p className="adm-mute adm-small">Se guardan desde que se despliega el backend nuevo. Para traer las anteriores, «Traer historial de Stripe».</p>
          <SyncStripe onDone={billing.reload} />
        </div>
      )}

      {stats && (
        <div className="viz-kpis">
          <Kpi label="Suscriptores de pago" value={fmtN(stats.paying)} hint={`${fmtN(stats.yearly)} anuales · ${fmtN(stats.monthly)} mensuales`} />
          <Kpi label="En la prueba gratis" value={fmtN(stats.trial)} hint={stats.trialCancelled ? `Y ${fmtN(stats.trialCancelled)} que ya la cancelaron` : "Sin cancelar"} />
          <Kpi label="Conversión de la prueba" value={fmtPct(ratio(stats.converted, stats.trialsDone))} hint={`${fmtN(stats.converted)} de ${fmtN(stats.trialsDone)} pruebas terminadas pagaron`} />
          <Kpi label="Cancelarán" value={fmtN(stats.cancelling)} hint="De pago que no se renovarán" />
          <Kpi label="Cobro pendiente" value={fmtN(stats.pastDue)} hint="Stripe está reintentando el cobro" />
          <Kpi label="Bajas (30 días)" value={fmtN(stats.churned)} hint={stats.churnRate != null ? `${fmtPct(stats.churnRate)} de los de pago de hace 30 días` : undefined} />
          <Kpi label="Regalados" value={fmtN(promo.length)} hint="Mistique+ regalado desde este panel" />
        </div>
      )}

      {history && (
        <Card title="Suscriptores por día" note={`Últimos ${DAYS} días, reconstruidos con las fechas de cada suscripción.`}>
          <Legend
            items={[
              { label: "De pago", color: C[0] },
              { label: "En prueba gratis", color: C[1] },
            ]}
          />
          <LineChart
            label="Suscriptores de pago y en prueba por día"
            dates={dates}
            partialLast
            series={[
              { key: "paying", label: "De pago", color: C[0], values: history.map((h) => h.paying) },
              { key: "trial", label: "En prueba", color: C[1], values: history.map((h) => h.trial) },
            ]}
          />
        </Card>
      )}

      {b && b.subs.length > 0 && (
        <Card title="Suscripciones" note="Pulsa una fila para abrir la ficha de la persona.">
          <div className="adm-row adm-filters" role="group" aria-label="Qué suscripciones">
            {FILTERS.map(([k, l]) => (
              <button key={k} type="button" className="adm-chip" aria-pressed={filter === k} onClick={() => setFilter(k)}>
                {l}
              </button>
            ))}
          </div>
          <div className="adm-table-wrap">
            <table className="adm-table adm-table--compact">
              <thead>
                <tr>
                  <th scope="col">Usuario</th>
                  <th scope="col">Estado</th>
                  <th scope="col">Plan</th>
                  <th scope="col">Desde</th>
                  <th scope="col">Próximo paso</th>
                  <th scope="col" className="adm-num">
                    Al mes
                  </th>
                  <th scope="col" className="adm-num">
                    Pagado
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, 200).map((s) => {
                  const st = subState(s);
                  return (
                    <tr key={s.id} onClick={() => openUser(s.uid)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && openUser(s.uid)}>
                      <td className="adm-cell-main">{personName(people.get(s.uid)?.displayName, s.uid)}</td>
                      <td>
                        <span className={`adm-state adm-state--${st.key}`}>{st.label}</span>
                      </td>
                      <td>{s.plan ? PLAN[s.plan] : "—"}</td>
                      <td className="adm-small">{fmtDay(s.created)}</td>
                      <td className="adm-small">{nextStep(s)}</td>
                      <td className="adm-num">{isPaying(s) ? fmtMoney(monthlyValue(s, last.get(s.id)), s.currency ?? cur) : "—"}</td>
                      <td className="adm-num">{paidBySub.get(s.id) ? fmtMoney(paidBySub.get(s.id)!, s.currency ?? cur) : "—"}</td>
                    </tr>
                  );
                })}
                {!rows.length && (
                  <tr>
                    <td colSpan={7} className="adm-mute adm-empty">
                      Ninguna.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <div className="viz-cols">
        <Card title="Paywall, últimos 30 días" note="Quién ve Mistique+ y quién paga. Solo de quien aceptó la analítica.">
          <FunnelBars
            steps={[
              { key: "viewers", label: "Ven Mistique+", value: pay.viewers },
              { key: "starts", label: "Van a pagar", value: pay.starts },
              { key: "successes", label: "Pagan", value: pay.successes },
            ]}
          />
          <h3 className="viz-sub">Qué lo abrió</h3>
          <BarList rows={Object.entries(pay.reasons).map(([k, v]) => ({ key: k, label: label("reason", k), value: v }))} />
          <h3 className="viz-sub">Qué plan eligen al ir a pagar</h3>
          <BarList rows={Object.entries(pay.products).map(([k, v]) => ({ key: k, label: label("product", k), value: v }))} />
        </Card>
        <Card title="Mistique+ regalado" note="Cuentas con Mistique+ regalado ahora mismo (de las más recientes).">
          {promo.length ? (
            <ul className="adm-people">
              {promo.map((u) => (
                <li key={u.id}>
                  <button type="button" className="adm-link" onClick={() => openUser(u.id)}>
                    {personName(u.displayName, u.id)}
                  </button>
                  <span className="adm-small adm-mute"> · {premiumLabel(u.premium)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="adm-mute adm-small">Ninguno.</p>
          )}
        </Card>
      </div>
    </Page>
  );
}

function nextStep(s: SubDoc): string {
  if (s.status === "trialing") return s.trialEnd ? `${s.cancelAtPeriodEnd ? "Acaba" : "Cobro"} el ${fmtDay(s.trialEnd)}` : "—";
  if (["canceled", "incomplete_expired", "unpaid"].includes(s.status)) return s.endedAt ? `Terminó el ${fmtDay(s.endedAt)}` : "Terminada";
  const end = s.cancelAt ?? s.periodEnd;
  if (!end) return "—";
  if (s.status === "past_due") return "Reintentando el cobro";
  return s.cancelAtPeriodEnd ? `Termina el ${fmtDay(end)}` : `Renueva el ${fmtDay(end)}`;
}
