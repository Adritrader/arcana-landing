"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { collection, getDocs, limit, orderBy, query, where } from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";
import { CARDS } from "@/content/cards";
import { app, db } from "@/lib/firebase";
import { errorText, fmtDate } from "../format";
import { BarList, Columns, DataTable, FunnelBars, Kpi, Legend, LineChart, type BarRow, type Delta } from "./charts";
import {
  addDays, FUNNEL, fmtDec, fmtN, fmtPct, fmtSecs, label, longDay, ratio, shortDay, sum, sumCounts, today, weighted,
  type Counts, type DailyMetrics, type Retention,
} from "./types";

const PERIODS = [7, 30, 90] as const;
type Period = (typeof PERIODS)[number];
/** Días que se leen: el periodo más largo, 7 más para comparar y margen para la retención a 30 días. */
const LOAD_DAYS = 100;
/** Días por llamada al rellenar (la función acepta 60, pero cada llamada tiene 9 minutos como mucho). */
const CHUNK = 15;
/** Paleta categórica (tonos para fondo oscuro), validada sobre `--surface`. */
const C = ["#338ced", "#e76624", "#00a888"] as const;

type Refresh = { from?: string; to?: string };
const refreshMetrics = () =>
  httpsCallable<Refresh, { ok: true; days: string[] }>(getFunctions(app, "us-central1"), "refreshMetrics", { timeout: 540_000 });

/** Días seguidos de `from` a `to`, ambos incluidos. */
function range(from: string, to: string): string[] {
  const out: string[] = [];
  for (let d = from; d <= to && out.length < 400; d = addDays(d, 1)) out.push(d);
  return out;
}

const cardName = (id: string) => CARDS.find((c) => c.id === id)?.text.es.name ?? id;
const rows = (c: Counts, kind = "any"): BarRow[] => Object.entries(c).map(([key, value]) => ({ key, label: label(kind, key), value }));

function deltaCount(a: number | null | undefined, b: number | null | undefined, vs: string): Delta | null {
  if (a == null || b == null) return null;
  if (a === b) return { text: `igual que el ${vs}`, dir: "flat" };
  if (b === 0) return null;
  const r = (a - b) / b;
  return { text: `${r > 0 ? "+" : "−"}${fmtPct(Math.abs(r))} frente al ${vs}`, dir: r > 0 ? "up" : "down" };
}

function deltaRate(a: number | null | undefined, b: number | null | undefined, vs: string): Delta | null {
  if (a == null || b == null) return null;
  const pp = (a - b) * 100;
  if (Math.abs(pp) < 0.05) return { text: `igual que el ${vs}`, dir: "flat" };
  return { text: `${pp > 0 ? "+" : "−"}${fmtDec(Math.abs(pp))} p. p. frente al ${vs}`, dir: pp > 0 ? "up" : "down" };
}

export function Metrics() {
  const [days, setDays] = useState<DailyMetrics[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [period, setPeriod] = useState<Period>(30);
  const [busy, setBusy] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);
  const [from, setFrom] = useState(() => addDays(today(), -30));
  const [to, setTo] = useState(() => addDays(today(), -1));

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const q = query(collection(db, "metricsDaily"), where("date", ">=", addDays(today(), -LOAD_DAYS)), orderBy("date"), limit(120));
      setDays((await getDocs(q)).docs.map((d) => d.data() as DailyMetrics));
    } catch (e) {
      setError(errorText(e));
      setDays((d) => d ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  /** Sin rango: hoy hasta ahora. Con rango: por tramos de `CHUNK` días, en orden (cada día usa los anteriores). */
  const recompute = async (r?: { from: string; to: string }) => {
    setError(null);
    setOk(null);
    const call = refreshMetrics();
    try {
      if (!r) {
        setBusy("Calculando hoy…");
        await call({});
      } else {
        const chunks: [string, string][] = [];
        for (let a = r.from; a <= r.to; a = addDays(a, CHUNK)) {
          const b = addDays(a, CHUNK - 1);
          chunks.push([a, b < r.to ? b : r.to]);
        }
        for (const [i, [a, b]] of chunks.entries()) {
          setBusy(`Calculando del ${shortDay(a)} al ${shortDay(b)} (${i + 1} de ${chunks.length})…`);
          await call({ from: a, to: b });
        }
      }
      setOk(r ? `Calculados del ${shortDay(r.from)} al ${shortDay(r.to)}.` : "Hoy, recalculado hasta ahora.");
      await load();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(null);
    }
  };

  const backfillError = from > to ? "La fecha de inicio va después de la final." : to > today() ? "Solo hasta hoy." : range(from, to).length > 120 ? "Como mucho 120 días de una vez." : null;

  const data = useMemo(() => (days ? summarize(days, period) : null), [days, period]);

  return (
    <section className="viz-page">
      <div className="adm-head">
        <h1 className="adm-h1">Métricas</h1>
        <p className="adm-mute adm-small">
          {data?.computedAt ? `Último cálculo: ${fmtDate(data.computedAt)}` : "Se calculan cada noche a las 00:30 (hora de Madrid)."}
        </p>
      </div>

      {/* Filtros y acciones: una fila sobre todo lo que afectan. */}
      <div className="adm-row viz-toolbar">
        <div className="adm-row" role="group" aria-label="Periodo">
          {PERIODS.map((p) => (
            <button key={p} type="button" className="adm-chip" aria-pressed={period === p} onClick={() => setPeriod(p)}>
              {p} días
            </button>
          ))}
        </div>
        <button type="button" className="btn btn--ghost btn--sm" disabled={!!busy} onClick={() => recompute()}>
          Actualizar hoy
        </button>
        <details className="viz-backfill">
          <summary className="btn btn--ghost btn--sm">Rellenar días…</summary>
          <form
            className="adm-card viz-backfill__form"
            onSubmit={(e) => {
              e.preventDefault();
              if (!backfillError) recompute({ from, to });
            }}
          >
            <p className="adm-small adm-mute">
              Recalcula cada día del rango con lo que hay en Firestore. Usuarios activos, cuentas nuevas, activación y retención salen
              también de antes del despliegue; sesiones, pantallas y embudo, solo desde entonces.
            </p>
            <div className="adm-row">
              <label className="adm-small">
                Desde{" "}
                <input className="adm-input" type="date" value={from} max={today()} onChange={(e) => setFrom(e.target.value)} required />
              </label>
              <label className="adm-small">
                Hasta <input className="adm-input" type="date" value={to} max={today()} onChange={(e) => setTo(e.target.value)} required />
              </label>
              <button className="btn btn--gold btn--sm" disabled={!!busy || !!backfillError}>
                Calcular
              </button>
            </div>
            {backfillError && <p className="adm-small adm-mute">{backfillError}</p>}
          </form>
        </details>
      </div>

      {busy && <p className="adm-ok" role="status">{busy} Puede tardar unos minutos: no cierres la pestaña.</p>}
      {ok && <p className="adm-ok" role="status">{ok}</p>}
      {error && <p className="adm-error">{error}</p>}

      {days === null && <p className="adm-mute">Cargando…</p>}
      {days !== null && !days.length && (
        <div className="adm-card adm-empty">
          <p>Aún no hay métricas en Firestore (`metricsDaily`).</p>
          <p className="adm-mute adm-small">
            Se calculan cada noche. Para empezar, rellena los últimos 30 días con «Rellenar días…» o calcula hoy con «Actualizar hoy».
          </p>
        </div>
      )}
      {data && (
        <div className="viz-body" aria-busy={loading || !!busy} style={{ opacity: loading ? 0.5 : 1 }}>
          <Dashboard data={data} period={period} />
        </div>
      )}
    </section>
  );
}

/* ───────────────────────── cálculo del periodo ───────────────────────── */

type Summary = ReturnType<typeof summarize>;

function summarize(all: DailyMetrics[], period: Period) {
  const byDate = new Map(all.map((d) => [d.date, d]));
  const end = all.at(-1)?.date ?? today();
  const dates = range(addDays(end, -(period - 1)), end);
  const partialLast = !!byDate.get(end)?.partial;
  const inPeriod = dates.map((d) => byDate.get(d)).filter((d): d is DailyMetrics => !!d);
  const complete = inPeriod.filter((d) => !d.partial);
  // Cifras de arriba: el último día completo, frente a 7 días antes.
  const ref = [...all].reverse().find((d) => !d.partial) ?? all.at(-1)!;
  const prev = byDate.get(addDays(ref.date, -7));
  const at = (n: number) => byDate.get(addDays(ref.date, -n));
  const premium = [...all].reverse().find((d) => d.premium)?.premium ?? null;
  const premiumDay = [...all].reverse().find((d) => d.premium)?.date;
  const premiumPrev = premiumDay ? byDate.get(addDays(premiumDay, -7))?.premium ?? null : null;
  const computedAt = Math.max(0, ...all.map((d) => d.computedAt ?? 0)) || null;
  return { byDate, dates, partialLast, inPeriod, complete, ref, prev, at, premium, premiumDay, premiumPrev, computedAt };
}

const col = (data: Summary, pick: (d: DailyMetrics) => number | null | undefined) => data.dates.map((d) => {
  const m = data.byDate.get(d);
  return m ? pick(m) ?? null : null;
});

/* ───────────────────────── panel ───────────────────────── */

function Dashboard({ data, period }: { data: Summary; period: Period }) {
  const { ref, prev, at, inPeriod } = data;
  const vs = shortDay(addDays(ref.date, -7));
  const sumOf = (pick: (d: DailyMetrics) => number | undefined | null) => sum(inPeriod.map(pick));
  const tracked = sumOf((d) => d.users.tracked);
  const active = sumOf((d) => d.users.active);
  const coverage = `Solo de quien aceptó la analítica: ${fmtPct(ratio(tracked, active))} de los usuarios activos del periodo.`;
  const sumC = (pick: (d: DailyMetrics) => Counts | undefined) => sumCounts(inPeriod.map(pick));
  const ret = (k: 1 | 7 | 30, n: number) => at(n)?.retention?.[`d${k}`]?.rate;

  const activation = [
    { key: "signups", label: "Cuentas nuevas", pick: (d: DailyMetrics) => d.activation.signups },
    { key: "onboarded", label: "Terminan la bienvenida", pick: (d: DailyMetrics) => d.activation.onboarded },
    { key: "revealed", label: "Descubren la carta", pick: (d: DailyMetrics) => d.activation.revealed },
    { key: "read", label: "Hacen una tirada", pick: (d: DailyMetrics) => d.activation.read },
  ];
  const activationMax = Math.max(0, ...activation.flatMap((a) => col(data, a.pick).map((v) => v ?? 0)));
  const signups = sumOf((d) => d.activation.signups);

  const funnel = sumC((d) => d.funnel);
  const paywall = {
    views: sumOf((d) => d.paywall.views),
    viewers: sumOf((d) => d.paywall.viewers),
    starts: sumOf((d) => d.paywall.starts),
    successes: sumOf((d) => d.paywall.successes),
    cancels: sumOf((d) => d.paywall.cancels),
  };
  const sessions = sumOf((d) => d.sessions.count);
  const byCount = (pick: (d: DailyMetrics) => number | null | undefined) => weighted(inPeriod, pick, (d) => d.sessions.count);
  const cards = sumCounts(inPeriod.map((d) => Object.fromEntries((d.cards ?? []).map((c) => [c.id, c.n]))));
  const title = `${period} días${data.partialLast ? ", con hoy hasta ahora" : ""}`;

  return (
    <>
      <p className="adm-small adm-mute viz-ref">
        Cifras del {longDay(ref.date)}
        {ref.partial ? " (hoy, hasta ahora)" : ""}, frente a 7 días antes. Usuarios activos medidos con analítica ese día:{" "}
        {fmtPct(ratio(ref.users.tracked, ref.users.active))}.
      </p>
      <div className="viz-kpis">
        <Kpi label="Usuarios activos (DAU)" value={fmtN(ref.users.active)} delta={deltaCount(ref.users.active, prev?.users.active, vs)} />
        <Kpi label="Semanales (WAU)" value={fmtN(ref.users.wau)} delta={deltaCount(ref.users.wau, prev?.users.wau, vs)} />
        <Kpi label="Mensuales (MAU)" value={fmtN(ref.users.mau)} delta={deltaCount(ref.users.mau, prev?.users.mau, vs)} />
        <Kpi label="DAU / MAU" value={fmtPct(ref.users.stickiness)} delta={deltaRate(ref.users.stickiness, prev?.users.stickiness, vs)} />
        <Kpi label="Cuentas nuevas" value={fmtN(ref.users.new)} delta={deltaCount(ref.users.new, prev?.users.new, vs)} />
        <Kpi
          label="Activación"
          value={fmtPct(ratio(ref.activation.revealed, ref.activation.signups))}
          delta={prev ? deltaRate(ratio(ref.activation.revealed, ref.activation.signups), ratio(prev.activation.revealed, prev.activation.signups), vs) : null}
          hint="Cuentas nuevas que descubren la carta ese día"
        />
        <Kpi label="Retención D1" value={fmtPct(ret(1, 1))} delta={deltaRate(ret(1, 1), ret(1, 8), vs)} hint={`Cohorte del ${shortDay(addDays(ref.date, -1))}`} />
        <Kpi label="Retención D7" value={fmtPct(ret(7, 7))} delta={deltaRate(ret(7, 7), ret(7, 14), vs)} hint={`Cohorte del ${shortDay(addDays(ref.date, -7))}`} />
        <Kpi label="Retención D30" value={fmtPct(ret(30, 30))} delta={deltaRate(ret(30, 30), ret(30, 37), vs)} hint={`Cohorte del ${shortDay(addDays(ref.date, -30))}`} />
        <Kpi
          label="Mistique+ activos"
          value={fmtN(data.premium?.active)}
          delta={deltaCount(data.premium?.active, data.premiumPrev?.active, data.premiumDay ? shortDay(addDays(data.premiumDay, -7)) : vs)}
        />
        <Kpi label="Conversión del paywall" value={fmtPct(ref.paywall.conversion)} delta={deltaRate(ref.paywall.conversion, prev?.paywall.conversion, vs)} hint="Pagan / ven Mistique+" />
      </div>

      <Card title="Usuarios activos" note="De todos los usuarios: lo que guarda el servidor, más la actividad medida de quien aceptó la analítica.">
        <Legend
          items={[
            { label: "Diarios (DAU)", color: C[0] },
            { label: "Semanales (WAU)", color: C[1] },
            { label: "Mensuales (MAU)", color: C[2] },
          ]}
        />
        <LineChart
          label={`Usuarios activos diarios, semanales y mensuales, ${title}`}
          dates={data.dates}
          partialLast={data.partialLast}
          series={[
            { key: "dau", label: "DAU", color: C[0], values: col(data, (d) => d.users.active) },
            { key: "wau", label: "WAU", color: C[1], values: col(data, (d) => d.users.wau) },
            { key: "mau", label: "MAU", color: C[2], values: col(data, (d) => d.users.mau) },
          ]}
        />
        <DataTable
          head={["Día", "DAU", "WAU", "MAU", "DAU / MAU", "Con analítica"]}
          rows={[...data.inPeriod].reverse().map((d) => [dayCell(d), fmtN(d.users.active), fmtN(d.users.wau), fmtN(d.users.mau), fmtPct(d.users.stickiness), fmtN(d.users.tracked)])}
        />
      </Card>

      <Card title="Cuentas nuevas y activación" note={`Lo que hacen las cuentas nuevas el mismo día que se registran. ${fmtN(signups)} cuentas nuevas en ${title}.`}>
        <div className="viz-multiples">
          {activation.map((a) => {
            const total = sumOf(a.pick);
            return (
              <div key={a.key}>
                <p className="viz-multiples__title">
                  <span>{a.label}</span>
                  <span>
                    <strong>{fmtN(total)}</strong>
                    {a.key !== "signups" && <span className="adm-mute"> · {fmtPct(ratio(total, signups))}</span>}
                  </span>
                </p>
                <Columns label={a.label} dates={data.dates} values={col(data, a.pick)} max={activationMax} color={C[0]} partialLast={data.partialLast} />
              </div>
            );
          })}
        </div>
        <DataTable
          head={["Día", ...activation.map((a) => a.label), "Escriben en el diario", "Ponen su fecha de nacimiento"]}
          rows={[...data.inPeriod].reverse().map((d) => [dayCell(d), ...activation.map((a) => fmtN(a.pick(d))), fmtN(d.activation.journaled), fmtN(d.activation.birth)])}
        />
      </Card>

      <Card title="Retención por cohortes" note="De los que se registraron cada día, qué parte vuelve 1, 7 y 30 días después. Las casillas se completan cuando pasa ese tiempo.">
        <Cohorts data={data} />
      </Card>

      <div className="viz-cols">
        <Card title="Embudo" note={`Suma de los usuarios de cada día: quien vuelve otro día cuenta otra vez. ${coverage}`}>
          <FunnelBars steps={FUNNEL.map(([key, l]) => ({ key, label: l, value: funnel[key] ?? 0 }))} />
        </Card>

        <Card title="Paywall (Mistique+)" note={coverage}>
          <dl className="viz-facts">
            <Fact k="Vistas" v={fmtN(paywall.views)} />
            <Fact k="Personas que lo ven" v={fmtN(paywall.viewers)} />
            <Fact k="Van a pagar" v={fmtN(paywall.starts)} />
            <Fact k="Pagan" v={fmtN(paywall.successes)} />
            <Fact k="Vuelven sin pagar" v={fmtN(paywall.cancels)} />
            <Fact k="Pagan / lo ven" v={fmtPct(ratio(paywall.successes, paywall.viewers))} />
          </dl>
          <h3 className="viz-sub">Qué lo abrió</h3>
          <BarList rows={rows(sumC((d) => d.paywall.byReason), "reason")} />
          <h3 className="viz-sub">Qué plan van a pagar</h3>
          <BarList rows={rows(sumC((d) => d.paywall.byProduct), "product")} />
        </Card>
      </div>

      <Card title="Uso" note={`Tiradas, cartas y diario: de todos los usuarios. Sesiones y pantallas: ${coverage.charAt(0).toLowerCase()}${coverage.slice(1)}`}>
        <dl className="viz-facts">
          <Fact k="Cartas del día descubiertas" v={fmtN(sumOf((d) => d.actions.reveals))} />
          <Fact k="Tiradas" v={fmtN(sumOf((d) => d.actions.readings))} />
          <Fact k="Notas del diario" v={fmtN(sumOf((d) => d.actions.journal))} />
          <Fact k="Sesiones" v={fmtN(sessions)} />
          <Fact k="Sesiones por usuario y día" v={fmtDec(weighted(inPeriod, (d) => d.sessions.perUser, (d) => d.sessions.users))} />
          <Fact k="Duración media" v={fmtSecs(byCount((d) => d.sessions.avgSeconds))} />
          <Fact k="Duración mediana" v={fmtSecs(byCount((d) => d.sessions.medianSeconds))} hint="Media de las medianas de cada día" />
          <Fact k="Tiempo activo medio" v={fmtSecs(byCount((d) => d.sessions.avgActiveSeconds))} hint="Con la app visible y en uso" />
          <Fact k="Tiempo activo mediano" v={fmtSecs(byCount((d) => d.sessions.medianActiveSeconds))} hint="Media de las medianas de cada día" />
          <Fact k="Pantallas por sesión" v={fmtDec(byCount((d) => d.sessions.avgScreens))} />
          <Fact k="Rebote" v={fmtPct(byCount((d) => d.sessions.bounceRate))} hint="Sesiones de una sola pantalla" />
        </dl>
        <div className="viz-cols viz-cols--3">
          <div>
            <h3 className="viz-sub">Pantallas más vistas</h3>
            <BarList rows={rows(sumC((d) => d.screens))} />
          </div>
          <div>
            <h3 className="viz-sub">Tiradas por tipo</h3>
            <BarList rows={rows(sumC((d) => d.readings.bySpread), "spread")} />
          </div>
          <div>
            <h3 className="viz-sub">Tiradas por tema</h3>
            <BarList rows={rows(sumC((d) => d.readings.byTopic), "topic")} />
          </div>
          <div>
            <h3 className="viz-sub">Cartas del día que más salen</h3>
            <BarList rows={Object.entries(cards).map(([id, n]) => ({ key: id, label: cardName(id), value: n }))} />
          </div>
          <div>
            <h3 className="viz-sub">Eventos de la app</h3>
            <BarList rows={rows(sumC((d) => d.events))} />
          </div>
        </div>
      </Card>

      <Card title="De dónde llegan" note={`Procedencia (utm_source, o la web de origen): ${coverage.charAt(0).toLowerCase()}${coverage.slice(1)} «Cómo nos conocieron» lo contestan en la bienvenida y cubre a todas las cuentas nuevas.`}>
        <div className="viz-cols viz-cols--4">
          <div>
            <h3 className="viz-sub">Visitas por procedencia</h3>
            <BarList rows={rows(sumC((d) => d.breakdown.source))} />
          </div>
          <div>
            <h3 className="viz-sub">Webs de origen</h3>
            <BarList rows={rows(sumC((d) => d.breakdown.referrer))} />
          </div>
          <div>
            <h3 className="viz-sub">Cuentas nuevas por procedencia</h3>
            <BarList rows={rows(sumC((d) => d.breakdown.newBySource))} />
          </div>
          <div>
            <h3 className="viz-sub">Cómo nos conocieron</h3>
            <BarList rows={rows(sumC((d) => d.onboarding.heardFrom), "heardFrom")} />
          </div>
        </div>
      </Card>

      <div className="viz-cols">
        <Card title="Qué buscan" note="Respuestas de la bienvenida de las cuentas nuevas del periodo (se pueden marcar varios temas).">
          <h3 className="viz-sub">Qué les trae a Mistique</h3>
          <BarList rows={rows(sumC((d) => d.onboarding.intents), "intents")} />
          <h3 className="viz-sub">Cuánto saben de tarot</h3>
          <BarList rows={rows(sumC((d) => d.onboarding.experience), "experience")} />
        </Card>

        <Card title="Dispositivos e idiomas" note={coverage}>
          <div className="viz-cols">
            <div>
              <h3 className="viz-sub">Plataforma</h3>
              <BarList rows={rows(sumC((d) => d.breakdown.platform))} />
              <h3 className="viz-sub">Cómo la usan</h3>
              <BarList rows={rows(sumC((d) => d.breakdown.display), "display")} />
            </div>
            <div>
              <h3 className="viz-sub">Sistema</h3>
              <BarList rows={rows(sumC((d) => d.breakdown.os))} />
              <h3 className="viz-sub">Idioma</h3>
              <BarList rows={rows(sumC((d) => d.breakdown.lang))} />
            </div>
          </div>
        </Card>
      </div>

      <Card
        title="Suscripciones a Mistique+"
        note={data.premiumDay ? `Foto del ${longDay(data.premiumDay)}, al calcular ese día (no depende del periodo).` : "Aún no hay ninguna foto de las suscripciones."}
      >
        {data.premium && (
          <dl className="viz-facts">
            <Fact k="Activos" v={fmtN(data.premium.active)} />
            <Fact k="Mensuales" v={fmtN(data.premium.monthly)} />
            <Fact k="Anuales" v={fmtN(data.premium.yearly)} />
            <Fact k="Regalados" v={fmtN(data.premium.promo)} />
            <Fact k="Cancelarán" v={fmtN(data.premium.cancelling)} hint="Han cancelado y no se renovarán" />
            <Fact k="Usuarios en total" v={fmtN(data.premium.users)} />
            <Fact k="Con Mistique+" v={fmtPct(ratio(data.premium.active, data.premium.users))} />
          </dl>
        )}
      </Card>
    </>
  );
}

const dayCell = (d: DailyMetrics) => (d.partial ? `${shortDay(d.date)} (hoy, hasta ahora)` : shortDay(d.date));

function Card({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="adm-card viz-card">
      <header className="viz-card__head">
        <h2 className="viz-card__title">{title}</h2>
        {note && <p className="adm-mute adm-small">{note}</p>}
      </header>
      {children}
    </section>
  );
}

function Fact({ k, v, hint }: { k: string; v: string; hint?: string }) {
  return (
    <div>
      <dt>{k}</dt>
      <dd>{v}</dd>
      {hint && <dd className="viz-facts__hint">{hint}</dd>}
    </div>
  );
}

/* ───────────────────────── retención ───────────────────────── */

/** Tramos fijos de retención (iguales para D1, D7 y D30) y su tono de azul, de menos a más. */
const BINS: [number, string, string][] = [
  [0.05, "#1757ac", "#ffffff"],
  [0.1, "#2370cd", "#ffffff"],
  [0.2, "#338ced", "#0b0b0b"],
  [0.4, "#6aabf1", "#0b0b0b"],
  [Infinity, "#b6d5f8", "#0b0b0b"],
];
const BIN_LABELS = ["< 5 %", "5–10 %", "10–20 %", "20–40 %", "≥ 40 %"];
const binOf = (rate: number) => BINS.find(([max]) => rate < max)!;

function Cohorts({ data }: { data: Summary }) {
  const rows = data.complete.filter((d) => d.activation.signups > 0).reverse();
  if (!rows.length) return <p className="adm-mute adm-small">Sin cuentas nuevas en este periodo.</p>;
  const cell = (r: Retention | undefined) => {
    if (!r || r.rate == null) return <td className="adm-num viz-heat viz-heat--empty" title="Aún no ha pasado ese tiempo" />;
    const [, bg, fg] = binOf(r.rate);
    return (
      <td className="adm-num viz-heat" style={{ background: bg, color: fg }} title={`${fmtN(r.returned)} de ${fmtN(r.cohort)}`}>
        {fmtPct(r.rate)}
      </td>
    );
  };
  return (
    <>
      <ul className="viz-legend" aria-label="Escala de color">
        {BINS.map(([, bg], i) => (
          <li key={bg}>
            <span className="viz-key viz-key--rect" style={{ background: bg }} />
            {BIN_LABELS[i]}
          </li>
        ))}
      </ul>
      <div className="adm-table-wrap viz-cohorts">
        <table className="adm-table adm-table--static adm-table--compact">
          <thead>
            <tr>
              <th scope="col">Día de registro</th>
              <th scope="col" className="adm-num">Cuentas</th>
              <th scope="col" className="adm-num">D1</th>
              <th scope="col" className="adm-num">D7</th>
              <th scope="col" className="adm-num">D30</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((d) => (
              <tr key={d.date}>
                <th scope="row">{longDay(d.date)}</th>
                <td className="adm-num">{fmtN(d.activation.signups)}</td>
                {cell(d.retention?.d1)}
                {cell(d.retention?.d7)}
                {cell(d.retention?.d30)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
