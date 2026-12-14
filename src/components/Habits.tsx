import type { Dictionary } from "@/i18n";
import { Icon } from "./Icon";
import { Chapter, MoonPhases } from "./Ornaments";

/**
 * Rejilla «bento»: en escritorio la racha (1.ª) y la luna (5.ª) ocupan dos columnas
 * y llevan su propio dibujo; el resto son tarjetas simples.
 */
function Visual({ icon }: { icon: string }) {
  if (icon === "shield") {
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
          {h.items.map((item) => {
            const featured = item.icon === "shield" || item.icon === "moon";
            return (
              <li key={item.title} className={`habit${featured ? " habit--wide" : ""}`}>
                <span className="habit__icon">
                  <Icon name={item.icon} size={24} />
                </span>
                <h3 className="h4">{item.title}</h3>
                <p>{item.text}</p>
                {featured && <Visual icon={item.icon} />}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
