import { Fragment } from "react";
import type { Dictionary } from "@/i18n";
import { Icon } from "./Icon";
import { Chapter, MoonPhases } from "./Ornaments";

/**
 * Rejilla «bento»: en escritorio la racha y la luna ocupan dos columnas y llevan su propio dibujo;
 * el diario (tras la racha) ocupa dos columnas y dos filas, con notas de ejemplo como en la pestaña
 * Diario de la app. El resto son tarjetas simples.
 */
function Visual({ icon }: { icon: string }) {
  if (icon === "flame") {
    // racha de una semana: seis días encendidos y hoy latiendo
    return (
      <div className="habit__visual habit__streak" aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className={i === 6 ? "is-today" : undefined}>
            <Icon name="flame" size={16} />
          </span>
        ))}
      </div>
    );
  }
  if (icon === "moon") {
    return (
      <div className="habit__visual" aria-hidden="true">
        <MoonPhases className="phases phases--lg" size={26} />
      </div>
    );
  }
  return null;
}

/** Diario: notas con fecha, carta o tirada y estado de ánimo (decorativas para lectores de pantalla). */
function JournalHabit({ t }: { t: Dictionary }) {
  const j = t.journal;
  return (
    <li className="habit habit--journal">
      <span className="habit__icon">
        <Icon name="quill" size={24} />
      </span>
      <h3 className="h4">{j.title}</h3>
      <p>{j.text}</p>
      <ol className="journal-card__list" aria-hidden="true">
        {j.entries.map((e) => (
          <li key={e.when} className="journal-card__entry">
            <div className="journal-card__meta">
              <span className="journal-card__when">{e.when}</span>
              <span className="journal-card__card">{e.card}</span>
              <span className="journal-card__mood">{e.mood}</span>
            </div>
            <p>{e.text}</p>
          </li>
        ))}
      </ol>
    </li>
  );
}

export function Habits({ t }: { t: Dictionary }) {
  const h = t.habits;
  return (
    <section className="section" data-section="habits" aria-labelledby="habits-title">
      <div className="container">
        <div className="section__head section__head--split">
          <div className="section__title">
            <Chapter n="IV">{h.eyebrow}</Chapter>
            <h2 id="habits-title" className="h2">{h.title}</h2>
          </div>
          <p className="lead">{h.lead}</p>
        </div>
        <ul className="habits">
          {h.items.map((item, i) => {
            const featured = item.icon === "flame" || item.icon === "moon";
            return (
              <Fragment key={item.title}>
                <li className={`habit${featured ? " habit--wide" : ""}`}>
                  <span className="habit__icon">
                    <Icon name={item.icon} size={24} />
                  </span>
                  <h3 className="h4">{item.title}</h3>
                  <p>{item.text}</p>
                  {featured && <Visual icon={item.icon} />}
                </li>
                {i === 0 && <JournalHabit t={t} />}
              </Fragment>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
