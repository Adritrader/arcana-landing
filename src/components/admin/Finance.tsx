"use client";

import { useMemo, useState } from "react";
import { useAdmin } from "./context";
import {
  byDay, byMonth, defaultMode, historyByDay, isPaying, loadBilling, mainCurrency, mrr, ofMode, syncBilling, useLoad, useUsers, type Billing,
} from "./data";
import { errorText, fmtDate } from "./format";
import { BarList, Columns, DataTable, Kpi, LineChart, type Delta } from "./metrics/charts";
import { addDays, addMonths, dayOf, fmtMoney, fmtN, fmtPct, longMonth, monthOf, shortDay, shortMonth, today } from "./metrics/types";
import { personName } from "./people";
import { Card, ModeSwitch, Page, Problem, Refresh } from "./ui";

const C0 = "#338ced";
const PERIODS = [30, 90] as const;
const MONTHS = 12;
const PLAN = { yearly: "Anual", monthly: "Mensual" } as const;

/** Trae de Stripe lo que no esté guardado (suscripciones, cobros y reembolsos). */
export function SyncStripe({ onDone }: { onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const run = async () => {
    setBusy(true);
    setMsg(null);
    try {
      const r = (await syncBilling()).data;
      setMsg({ ok: true, text: `Hecho (${r.live ? "modo real" : "modo pruebas"}): ${fmtN(r.subscriptions)} suscripciones, ${fmtN(r.newPayments)} cobros nuevos, ${fmtN(r.refunds)} reembolsos.` });
      onDone();
    } catch (e) {
      const code = (e as { code?: string }).code;
      setMsg({ ok: false, text: code === "functions/not-found" ? "La función syncBilling no está desplegada (repo de la app: npm run deploy:backend)." : errorText(e) });
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <button type="button" className="btn btn--ghost btn--sm" onClick={run} disabled={busy}>
        {busy ? "Trayendo de Stripe…" : "Traer historial de Stripe"}
      </button>
      {msg && <p className={msg.ok ? "adm-ok" : "adm-error"}>{msg.text}</p>}
    </>
  );
}

const sumMap = (m: Map<string, number>, keys: string[]) => keys.reduce((s, k) => s + (m.get(k) ?? 0), 0);

function delta(a: number, b: number, vs: string): Delta | null {
  if (!b) return null;
  const r = (a - b) / b;
  if (Math.abs(r) < 0.005) return { text: `igual que ${vs}`, dir: "flat" };
  return { text: `${r > 0 ? "+" : "−"}${fmtPct(Math.abs(r))} frente a ${vs}`, dir: r > 0 ? "up" : "down" };
}

export function Finance() {
  const billing = useLoad("billing", loadBilling);
  const [mode, setMode] = useState<boolean | null>(null);
  const [period, setPeriod] = useState<(typeof PERIODS)[number]>(30);

  const all = billing.data;
  const live = mode ?? (all ? defaultMode(all) : true);
  const b = all ? ofMode(all, live) : null;
  const cur = b ? mainCurrency(b) : "eur";
  const eur = (n: number) => fmtMoney(n * 100, cur, true);

  return (
    <Page
      title="Finanzas"
      note="Cobros de Stripe: importes brutos (lo que paga el cliente, con impuestos si el precio los incluye), antes de las comisiones de Stripe."
      actions={
        <>
          {all && <ModeSwitch live={live} onChange={setMode} hasTest={all.payments.some((p) => !p.live) || all.subs.some((s) => !s.live)} hasLive={all.payments.some((p) => p.live) || all.subs.some((s) => s.live)} />}
          <Refresh busy={billing.loading} onClick={billing.reload} />
        </>
      }
    >
      <Problem error={billing.error} />
      <div className="adm-row">
        <SyncStripe onDone={billing.reload} />
        <span className="adm-small adm-mute">Solo hace falta una vez (o si falta algún cobro): lo nuevo se guarda solo con cada pago.</span>
      </div>
      {!live && <p className="adm-ok adm-small">Viendo datos de pruebas de Stripe (no son ventas reales).</p>}
      {b && <Money b={b} cur={cur} eur={eur} period={period} setPeriod={setPeriod} />}
    </Page>
  );
}

function Money({ b, cur, eur, period, setPeriod }: { b: Billing; cur: string; eur: (n: number) => string; period: number; setPeriod: (p: (typeof PERIODS)[number]) => void }) {
  const { openUser } = useAdmin();
  const now = today();
  const month = monthOf(Date.now());
  const prevMonth = addMonths(month, -1);
  const dom = Number(now.slice(8, 10));

  const d = useMemo(() => byDay(b), [b]);
  const m = useMemo(() => byMonth(b), [b]);

  const k = useMemo(() => {
    const prevDays = Array.from({ length: dom }, (_, i) => `${prevMonth}-${String(i + 1).padStart(2, "0")}`);
    const last30 = Array.from({ length: 30 }, (_, i) => addDays(now, -i));
    const gross = b.payments.reduce((s, p) => s + p.amount, 0);
    const refunded = b.refunds.reduce((s, r) => s + r.amount, 0);
    const paying = b.subs.filter(isPaying).length;
    const r30 = sumMap(d.gross, last30);
    return {
      month: m.gross.get(month) ?? 0,
      prevSamePeriod: sumMap(d.gross, prevDays),
      prevMonth: m.gross.get(prevMonth) ?? 0,
      mrr: mrr(b),
      gross,
      refunded,
      r30,
      arppu: paying ? r30 / paying : null,
      avg: b.payments.length ? gross / b.payments.length : null,
    };
  }, [b, d, m, month, prevMonth, dom, now]);

  const months = useMemo(() => Array.from({ length: MONTHS }, (_, i) => addMonths(month, i - MONTHS + 1)), [month]);
  const dates = useMemo(() => Array.from({ length: period }, (_, i) => addDays(now, i - period + 1)), [period, now]);
  const mrrDates = useMemo(() => Array.from({ length: 90 }, (_, i) => addDays(now, i - 89)), [now]);
  const mrrHistory = useMemo(() => historyByDay(b, mrrDates), [b, mrrDates]);

  const kinds = useMemo(() => {
    const fresh = new Map<string, number>();
    const renew = new Map<string, number>();
    for (const p of b.payments) {
      const target = p.reason === "subscription_cycle" ? renew : fresh;
      target.set(monthOf(p.at), (target.get(monthOf(p.at)) ?? 0) + p.amount);
    }
    return { fresh, renew };
  }, [b]);
  const kindsMax = Math.max(0, ...months.flatMap((x) => [(kinds.fresh.get(x) ?? 0) / 100, (kinds.renew.get(x) ?? 0) / 100]));

  const byPlan = useMemo(() => {
    const n = new Map<string, number>();
    for (const p of b.payments) n.set(p.plan ?? "otro", (n.get(p.plan ?? "otro") ?? 0) + p.amount);
    return [...n].map(([key, v]) => ({ key, label: key === "otro" ? "Sin plan" : PLAN[key as keyof typeof PLAN], value: v / 100 }));
  }, [b]);

  const latest = b.payments.slice(0, 40);
  const people = useUsers([...latest.map((p) => p.uid), ...b.refunds.map((r) => r.uid)]);

  if (!b.payments.length && !b.subs.length) {
    return (
      <div className="adm-card adm-empty">
        <p>Aún no hay cobros guardados.</p>
        <p className="adm-mute adm-small">Se guardan con cada pago desde que se despliega el backend nuevo; los anteriores, con «Traer historial de Stripe».</p>
      </div>
    );
  }

  return (
    <>
      <div className="viz-kpis">
        <Kpi label="Ingresos este mes" value={fmtMoney(k.month, cur)} delta={delta(k.month, k.prevSamePeriod, `los mismos días del mes pasado`)} hint={`Todo ${longMonth(prevMonth)}: ${fmtMoney(k.prevMonth, cur)}`} />
        <Kpi label="MRR" value={fmtMoney(k.mrr, cur)} hint="Ingreso mensual recurrente (anuales ÷ 12)" />
        <Kpi label="ARR" value={fmtMoney(k.mrr * 12, cur, true)} hint="MRR × 12" />
        <Kpi label="Últimos 30 días" value={fmtMoney(k.r30, cur)} />
        <Kpi label="Ingreso medio por suscriptor" value={k.arppu != null ? fmtMoney(k.arppu, cur) : "—"} hint="Últimos 30 días ÷ suscriptores de pago" />
        <Kpi label="Facturado en total" value={fmtMoney(k.gross, cur)} hint={`${fmtN(b.payments.length)} cobros · medio ${fmtMoney(k.avg, cur)}`} />
        <Kpi label="Reembolsado" value={fmtMoney(k.refunded, cur)} hint={k.gross ? `${fmtPct(k.refunded / k.gross)} de lo facturado · neto ${fmtMoney(k.gross - k.refunded, cur)}` : undefined} />
      </div>

      <Card title="Ingresos por mes" note={`Últimos ${MONTHS} meses; el actual, hasta hoy.`}>
        <Columns
          label="Ingresos"
          dates={months}
          ticks={months.map(shortMonth)}
          titles={months.map((x) => (x === month ? `${longMonth(x)} (hasta hoy)` : longMonth(x)))}
          values={months.map((x) => (m.gross.get(x) ?? 0) / 100)}
          color={C0}
          partialLast
          format={eur}
          height={200}
        />
        <DataTable
          head={["Mes", "Cobros", "Ingresos", "Reembolsos", "Neto"]}
          rows={[...months].reverse().map((x) => [longMonth(x), fmtN(m.count.get(x) ?? 0), fmtMoney(m.gross.get(x) ?? 0, cur), fmtMoney(m.refunded.get(x) ?? 0, cur), fmtMoney((m.gross.get(x) ?? 0) - (m.refunded.get(x) ?? 0), cur)])}
        />
      </Card>

      <Card
        title="Ingresos por día"
        action={
          <div className="adm-row" role="group" aria-label="Periodo">
            {PERIODS.map((p) => (
              <button key={p} type="button" className="adm-chip" aria-pressed={period === p} onClick={() => setPeriod(p)}>
                {p} días
              </button>
            ))}
          </div>
        }
      >
        <Columns label="Ingresos" dates={dates} values={dates.map((x) => (d.gross.get(x) ?? 0) / 100)} color={C0} partialLast format={eur} />
        <DataTable
          head={["Día", "Cobros", "Ingresos", "Reembolsos"]}
          rows={[...dates].reverse().filter((x) => d.count.get(x) || d.refunded.get(x)).map((x) => [shortDay(x), fmtN(d.count.get(x) ?? 0), fmtMoney(d.gross.get(x) ?? 0, cur), fmtMoney(d.refunded.get(x) ?? 0, cur)])}
        />
      </Card>

      <div className="viz-cols">
        <Card title="MRR por día" note="Últimos 90 días: lo que aportan al mes las suscripciones de pago de cada día.">
          <LineChart label="MRR por día" dates={mrrDates} partialLast series={[{ key: "mrr", label: "MRR", color: C0, values: mrrHistory.map((h) => h.mrr / 100) }]} format={eur} />
        </Card>
        <Card title="Por plan" note="Todo lo facturado, por plan.">
          <BarList rows={byPlan} format={eur} />
        </Card>
      </div>

      <Card title="Altas y renovaciones" note="Primer cobro de cada suscripción (alta o al acabar la prueba) frente a las renovaciones, por mes. Misma escala.">
        <div className="viz-multiples viz-multiples--2">
          {(
            [
              ["fresh", "Altas", kinds.fresh],
              ["renew", "Renovaciones", kinds.renew],
            ] as const
          ).map(([key, l, map]) => (
            <div key={key}>
              <p className="viz-multiples__title">
                <span>{l}</span>
                <strong>{fmtMoney(sumMap(map, months), cur)}</strong>
              </p>
              <Columns
                label={l}
                dates={months}
                ticks={months.map(shortMonth)}
                titles={months.map(longMonth)}
                values={months.map((x) => (map.get(x) ?? 0) / 100)}
                color={C0}
                max={kindsMax}
                partialLast
                format={eur}
              />
            </div>
          ))}
        </div>
      </Card>

      <Card title="Últimos cobros" note="Pulsa una fila para abrir la ficha de la persona.">
        <div className="adm-table-wrap">
          <table className="adm-table adm-table--compact">
            <thead>
              <tr>
                <th scope="col">Fecha</th>
                <th scope="col">Usuario</th>
                <th scope="col">Plan</th>
                <th scope="col">Tipo</th>
                <th scope="col" className="adm-num">
                  Importe
                </th>
              </tr>
            </thead>
            <tbody>
              {latest.map((p) => (
                <tr key={p.id} onClick={() => p.uid && openUser(p.uid)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && p.uid && openUser(p.uid)}>
                  <td className="adm-small">{fmtDate(p.at)}</td>
                  <td className="adm-cell-main">{p.uid ? personName(people.get(p.uid)?.displayName, p.uid) : "—"}</td>
                  <td>{p.plan ? PLAN[p.plan] : "—"}</td>
                  <td className="adm-small">{p.reason === "subscription_cycle" ? "Renovación" : p.reason === "subscription_create" ? "Alta" : p.reason ?? "—"}</td>
                  <td className="adm-num">{fmtMoney(p.amount, p.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {b.refunds.length > 0 && (
          <>
            <h3 className="viz-sub">Reembolsos</h3>
            <ul className="adm-list adm-list--dense">
              {[...b.refunds]
                .sort((x, y) => y.at - x.at)
                .map((r) => (
                  <li key={r.id}>
                    <span className="adm-mute adm-small">{shortDay(dayOf(r.at))}</span> · <strong>{fmtMoney(r.amount, r.currency)}</strong> de {fmtMoney(r.charged, r.currency)}
                    {r.uid && (
                      <>
                        {" · "}
                        <button type="button" className="adm-link" onClick={() => openUser(r.uid!)}>
                          {personName(people.get(r.uid)?.displayName, r.uid)}
                        </button>
                      </>
                    )}
                  </li>
                ))}
            </ul>
          </>
        )}
      </Card>
    </>
  );
}
