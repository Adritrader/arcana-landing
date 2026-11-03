import type { Dictionary } from "@/i18n";
import { Icon } from "./Icon";

export function Habits({ t }: { t: Dictionary }) {
  const h = t.habits;
  return (
    <section className="section" data-section="habits" aria-labelledby="habits-title">
      <div className="container">
        <div className="section__head section__head--split">
          <h2 id="habits-title" className="h2">{h.title}</h2>
          <p className="lead">{h.lead}</p>
        </div>
        <ul className="habits">
          {h.items.map((item) => (
            <li key={item.title} className="habit">
              <span className="habit__icon">
                <Icon name={item.icon} size={24} />
              </span>
              <h3 className="h4">{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
