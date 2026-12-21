/* eslint-disable @next/next/no-img-element */
import { majorCard } from "@/config/content";
import { appUrl } from "@/config/site";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { Icon } from "./Icon";
import { Moon } from "./Moon";

/** Cartas decorativas a los lados (solo escritorio): [carpeta, arcano]. */
const sideCards = [
  ["piamontes-1865", 18],
  ["rws-1909", 17],
  ["parisino-1600", 10],
  ["marsella-1701", 21],
] as const;

export function FinalCta({ lang, t }: { lang: Locale; t: Dictionary }) {
  const f = t.final;
  return (
    <section className="final" data-section="final" aria-labelledby="final-title">
      <div className="final__cards" aria-hidden="true">
        {sideCards.map(([folder, n], i) => (
          <img key={folder} src={majorCard(folder, n)} alt="" width={300} height={530} loading="lazy" decoding="async" className={`final__card final__card--${i}`} />
        ))}
      </div>
      <div className="container">
        {/* portal en arco: rayos que giran tras la luna de hoy */}
        <div className="final__inner portal">
          <span className="portal__rays" aria-hidden="true" />
          <Moon phases={f.phases} template={f.moon} />
          <h2 id="final-title" className="display display--sm">{f.title}</h2>
          <p className="lead">{f.text}</p>
          <a className="btn btn--gold btn--lg btn--aura" href={appUrl("final", { lang, page: "home" })} data-cta="final">
            {f.cta} <Icon name="arrow" size={18} />
          </a>
          <p className="micro">{f.note}</p>
        </div>
      </div>
    </section>
  );
}
