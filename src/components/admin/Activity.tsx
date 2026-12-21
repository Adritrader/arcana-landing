"use client";

import { useEffect, useMemo, useState } from "react";
import { collectionGroup, limit, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAdmin } from "./context";
import { useUsers } from "./data";
import { describe, KINDS, type Kind } from "./describe";
import { errorText, tsMs } from "./format";
import { dayOf, longDay, today, addDays } from "./metrics/types";
import { countryOf, personName } from "./people";
import { Card, Page, Problem } from "./ui";

/**
 * Lo que hace la gente en la app, en frases y en directo: «Ana sacó su carta del día: La Estrella».
 * Sale de `users/{uid}/events` (todas las cuentas): solo de quien aceptó la analítica.
 */

export type FeedItem = { id: string; uid: string; at: number | null; name: string; kind: Kind; text: string };

/** Los últimos `n` eventos de todas las cuentas, en directo. */
export function useLiveEvents(n: number) {
  const [items, setItems] = useState<FeedItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const q = query(collectionGroup(db, "events"), orderBy("ts", "desc"), limit(n));
    return onSnapshot(
      q,
      (snap) => {
        setItems(
          snap.docs.map((d) => {
            const e = d.data();
            const name = String(e.name ?? "");
            const { kind, text } = describe(name, e.props as Record<string, unknown>);
            return { id: d.id, uid: d.ref.parent.parent?.id ?? "", at: tsMs(e.ts), name, kind, text };
          }),
        );
        setError(null);
      },
      (e) => {
        setError(errorText(e));
        setItems((x) => x ?? []);
      },
    );
  }, [n]);
  return { items, error };
}

const time = new Intl.DateTimeFormat("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" });

const dayTitle = (d: string) => (d === today() ? "Hoy" : d === addDays(today(), -1) ? "Ayer" : longDay(d));

/** Lista de la actividad, agrupada por día. */
export function Feed({ items, compact = false }: { items: FeedItem[]; compact?: boolean }) {
  const { openUser } = useAdmin();
  const people = useUsers(items.map((i) => i.uid));
  const groups = useMemo(() => {
    const out: { day: string; items: FeedItem[] }[] = [];
    for (const i of [...items].sort((a, b) => (b.at ?? 0) - (a.at ?? 0))) {
      const d = i.at ? dayOf(i.at) : "";
      if (out.at(-1)?.day !== d) out.push({ day: d, items: [] });
      out.at(-1)!.items.push(i);
    }
    return out;
  }, [items]);

  if (!items.length) return <p className="adm-mute adm-small">Nada todavía.</p>;
  return (
    <div className="adm-timeline">
      {groups.map((g) => (
        <section key={g.day}>
          {!compact && <h3 className="adm-timeline__day">{g.day ? dayTitle(g.day) : "Sin fecha"}</h3>}
          <ol>
            {g.items.map((i) => {
              const u = people.get(i.uid);
              const country = countryOf(u?.tz)?.name;
              return (
                <li key={`${i.uid}/${i.id}`} className={`adm-event adm-event--${i.kind}`}>
                  <time className="adm-event__time">{i.at ? time.format(i.at) : "—"}</time>
                  <span className="adm-event__dot" aria-hidden="true" />
                  <span className="adm-event__body">
                    <button type="button" className="adm-link adm-event__who" onClick={() => openUser(i.uid)}>
                      {personName(u?.displayName, i.uid)}
                    </button>
                    {country && <span className="adm-mute adm-small"> · {country}</span>}
                    <span className="adm-event__text">{i.text}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}

type Filter = "important" | Exclude<Kind, "tech"> | "all";

export function Activity() {
  const [n, setN] = useState(200);
  const [filter, setFilter] = useState<Filter>("important");
  const { items, error } = useLiveEvents(n);
  const shown = useMemo(
    () => (items ?? []).filter((i) => (filter === "all" ? true : filter === "important" ? i.kind !== "tech" : i.kind === filter)),
    [items, filter],
  );
  const people = new Set((items ?? []).map((i) => i.uid)).size;

  return (
    <Page
      title="Actividad"
      note={
        <>
          Lo que hace cada persona en la app, en directo: se actualiza sola. Solo de quien aceptó la analítica (la carta del día y las tiradas de todos
          están en la ficha de cada usuario). Pulsa un nombre para abrir su ficha.
        </>
      }
    >
      <div className="adm-row viz-toolbar" role="group" aria-label="Qué enseñar">
        <button type="button" className="adm-chip" aria-pressed={filter === "important"} onClick={() => setFilter("important")}>
          Lo importante
        </button>
        {KINDS.map(([k, l]) => (
          <button key={k} type="button" className="adm-chip" aria-pressed={filter === k} onClick={() => setFilter(k)}>
            {l}
          </button>
        ))}
        <button type="button" className="adm-chip" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
          Todo (también pantallas)
        </button>
      </div>
      <Problem error={error} />
      <Card title={items ? `${shown.length} de los ${items.length} últimos eventos · ${people} personas` : "Cargando…"}>
        {items && <Feed items={shown} />}
        {items && items.length >= n && (
          <div className="adm-row adm-more">
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setN((x) => x + 300)}>
              Cargar más
            </button>
          </div>
        )}
      </Card>
    </Page>
  );
}
