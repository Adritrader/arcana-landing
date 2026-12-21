"use client";

import { useMemo } from "react";
import { loadUsers, loadVisits, useLoad } from "./data";
import { BarList, Columns, DataTable } from "./metrics/charts";
import { Metrics } from "./metrics/Metrics";
import { fmtN, fmtPct, hourOf } from "./metrics/types";
import { countryOf } from "./people";
import { Card, Problem } from "./ui";

const C0 = "#338ced";
const HOURS = Array.from({ length: 24 }, (_, h) => String(h));
const WEEK = ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"];
const WEEK_LONG = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábados", "Domingos"];
const weekday = (ms: number) => (["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const).indexOf(new Intl.DateTimeFormat("en-GB", { weekday: "short", timeZone: "Europe/Madrid" }).format(ms) as "Mon");

/** Analíticas avanzadas: las métricas diarias (retención, embudo…) más países y horarios. */
export function Analytics() {
  return (
    <Metrics
      extra={
        <div className="viz-cols">
          <Countries />
          <Hours />
        </div>
      }
    />
  );
}

function Countries() {
  const users = useLoad("users", loadUsers);
  const list = users.data?.users ?? [];
  const rows = useMemo(() => {
    const n = new Map<string, number>();
    for (const u of list) {
      const c = countryOf(u.tz)?.name ?? "Sin dato";
      n.set(c, (n.get(c) ?? 0) + 1);
    }
    return [...n].map(([k, v]) => ({ key: k, label: k, value: v }));
  }, [list]);
  const langs = useMemo(() => {
    const n = new Map<string, number>();
    for (const u of list) n.set((u.lang ?? "?").toUpperCase(), (n.get((u.lang ?? "?").toUpperCase()) ?? 0) + 1);
    return [...n].map(([k, v]) => ({ key: k, label: k, value: v }));
  }, [list]);
  return (
    <Card title="Países e idiomas" note={`De las ${fmtN(list.length)} cuentas más recientes. País por la zona horaria del dispositivo (sin usar la IP).`}>
      <Problem error={users.error} />
      <h3 className="viz-sub">Países</h3>
      <BarList rows={rows} limit={10} />
      <h3 className="viz-sub">Idioma de la app</h3>
      <BarList rows={langs} />
      <DataTable head={["País", "Cuentas", "Parte"]} rows={[...rows].sort((a, b) => b.value - a.value).map((r) => [r.label, fmtN(r.value), fmtPct(r.value / (list.length || 1))])} />
    </Card>
  );
}

function Hours() {
  const visits = useLoad("visits30", () => loadVisits(30));
  const v = visits.data ?? [];
  const byHour = useMemo(() => {
    const n = Array(24).fill(0) as number[];
    for (const x of v) if (x.start) n[hourOf(x.start)]++;
    return n;
  }, [v]);
  const byDay = useMemo(() => {
    const n = Array(7).fill(0) as number[];
    for (const x of v) if (x.start) n[weekday(x.start)]++;
    return n;
  }, [v]);
  const peak = byHour.indexOf(Math.max(...byHour));
  return (
    <Card
      title="Cuándo entran"
      note={`Visitas de los últimos 30 días (${fmtN(v.length)}), hora de Madrid. Solo de quien aceptó la analítica.${v.length ? ` Hora punta: de ${peak}:00 a ${peak + 1}:00.` : ""}`}
    >
      <Problem error={visits.error} />
      <h3 className="viz-sub">Por hora del día</h3>
      <Columns label="Visitas" dates={HOURS} ticks={HOURS.map((h) => `${h}h`)} titles={HOURS.map((h) => `De ${h}:00 a ${Number(h) + 1}:00`)} values={byHour} color={C0} height={170} />
      <h3 className="viz-sub">Por día de la semana</h3>
      <Columns label="Visitas" dates={WEEK} ticks={WEEK} titles={WEEK_LONG} values={byDay} color={C0} height={150} />
      <DataTable head={["Hora", "Visitas"]} rows={HOURS.map((h, i) => [`${h}:00`, fmtN(byHour[i])])} />
    </Card>
  );
}
