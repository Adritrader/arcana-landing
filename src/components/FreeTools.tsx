import type { SpreadId } from "@/config/content";
import { fill, type Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { pageUrl, toolPageKeys, type ToolPageKey } from "@/i18n/pages";
import { toolSpread } from "@/tarot";
import { Icon } from "./Icon";
import { Diagram } from "./Spreads";

const diagram: Record<ToolPageKey, SpreadId> = { daily: "yesNo", yesno: "yesNo", three: "ppf", love: "heart" };

/** Tarjetas que llevan a las tiradas gratis (portada y pie de cada tirada). */
export function ToolCards({ lang, t, exclude }: { lang: Locale; t: Dictionary; exclude?: ToolPageKey }) {
  return (
    <ul className="toolcards">
      {toolPageKeys
        .filter((k) => k !== exclude)
        .map((k) => {
          const item = t.tools.items[k];
          const n = toolSpread[k].cards;
          return (
            <li key={k}>
              <a className="toolcard" href={pageUrl(k, lang)} data-cta={`tools-${k}`}>
                <Diagram id={diagram[k]} />
                <span className="toolcard__count">{n === 1 ? t.spreads.cardOne : fill(t.spreads.cardMany, { n })}</span>
                <span className="toolcard__name">{item.name}</span>
                <span className="toolcard__text">{item.short}</span>
                <span className="toolcard__go">
                  {t.tools.open} <Icon name="arrow" size={16} />
                </span>
              </a>
            </li>
          );
        })}
    </ul>
  );
}

/** Portada: las cuatro tiradas gratis, sin cuenta. */
export function FreeTools({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section id="gratis" className="section" data-section="free-tools" aria-labelledby="tools-title">
      <div className="container">
        <div className="section__head section__head--split">
          <div className="section__title">
            <p className="eyebrow">{t.tools.eyebrow}</p>
            <h2 id="tools-title" className="h2">{t.tools.title}</h2>
          </div>
          <p className="lead">{t.tools.lead}</p>
        </div>
        <ToolCards lang={lang} t={t} />
      </div>
    </section>
  );
}
