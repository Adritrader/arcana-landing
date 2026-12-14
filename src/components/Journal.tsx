import type { Dictionary } from "@/i18n";
import { Icon } from "./Icon";
import { Chapter } from "./Ornaments";

/**
 * Mientras no esté la captura real (`docs/novedades.jpg` exportada a WebP en
 * `public/screens/<lang>/journal.webp`), se dibuja una tarjeta de estadísticas en HTML.
 */
const suitData = [
  { key: "major", pct: 32, color: "var(--gold)" },
  { key: "cups", pct: 24, color: "var(--tide)" },
  { key: "wands", pct: 18, color: "var(--ember)" },
  { key: "swords", pct: 14, color: "var(--air)" },
  { key: "pentacles", pct: 12, color: "var(--moss)" },
] as const;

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
        <div className="stats-card" aria-hidden="true">
          <p className="stats-card__title">{j.mockTitle}</p>
          <div className="stats-card__bar">
            {suitData.map((s) => (
              <span key={s.key} style={{ width: `${s.pct}%`, background: s.color }} />
            ))}
          </div>
          <ul className="stats-card__legend">
            {suitData.map((s) => (
              <li key={s.key}>
                <i style={{ background: s.color }} />
                {j.suits[s.key]} <b>{s.pct} %</b>
              </li>
            ))}
          </ul>
          <div className="stats-card__row">
            <div>
              <small>{j.repeated}</small>
              <strong>{j.repeatedCard}</strong>
              <span>×4</span>
            </div>
            <div>
              <small>{j.reversed}</small>
              <strong>27 %</strong>
              <span className="ring" style={{ "--v": 0.27 } as React.CSSProperties} />
            </div>
          </div>
          <blockquote className="stats-card__entry">
            <Icon name="book" size={16} />
            <p>{j.entry}</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
