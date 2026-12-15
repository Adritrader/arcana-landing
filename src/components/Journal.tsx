import type { Dictionary } from "@/i18n";
import { Icon } from "./Icon";
import { Chapter } from "./Ornaments";

/**
 * Diario de ejemplo dibujado en HTML: notas con fecha, carta o tirada y estado de ánimo,
 * como en la pestaña Diario de la app.
 */
export function Journal({ t }: { t: Dictionary }) {
  const j = t.journal;
  return (
    <section className="section section--ink" data-section="journal" aria-labelledby="journal-title">
      <div className="container journal">
        <div className="journal__copy">
          <Chapter n="V">{j.eyebrow}</Chapter>
          <h2 id="journal-title" className="h2">{j.title}</h2>
          <p className="lead">{j.text}</p>
        </div>
        <div className="journal-card" aria-hidden="true">
          <p className="journal-card__title">
            <Icon name="book" size={20} />
            {j.mockTitle}
          </p>
          <ol className="journal-card__list">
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
        </div>
      </div>
    </section>
  );
}
