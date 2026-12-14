import type { Dictionary } from "@/i18n";
import { HoldToReveal } from "./HoldToReveal";
import { Icon } from "./Icon";
import { Chapter } from "./Ornaments";

export function Ritual({ t }: { t: Dictionary }) {
  const r = t.ritual;
  return (
    <section id="ritual" className="section section--ink" data-section="ritual" aria-labelledby="ritual-title">
      <div className="container">
        <div className="ritual__top">
          <div className="section__head">
            <Chapter n="I">{t.nav.ritual}</Chapter>
            <h2 id="ritual-title" className="h2">{r.title}</h2>
            <p className="lead">{r.lead}</p>
            <p className="note">
              <Icon name="lock" size={18} />
              <span>{r.note}</span>
            </p>
          </div>
          <HoldToReveal cardName={t.hero.cardName} holdLabel={r.demoHold} againLabel={r.demoAgain} advice={r.demoAdvice} />
        </div>
        <ol className="steps">
          {r.steps.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step__n" aria-hidden="true">{["I", "II", "III"][i]}</span>
              <h3 className="h3">{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
