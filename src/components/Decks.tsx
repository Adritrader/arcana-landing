/* eslint-disable @next/next/no-img-element */
import { decks, fanCards, historicDecks, majorCard } from "@/config/content";
import { fill, type Dictionary } from "@/i18n";
import { CardArt } from "./CardArt";
import { Icon } from "./Icon";
import { Chapter } from "./Ornaments";
import { TiltCard } from "./TiltCard";

/** Orden de pintado del abanico: el del centro (El Sol) va el último para quedar encima. */
const fanSlots = [
  { card: fanCards[0], pos: -1 },
  { card: fanCards[2], pos: 1 },
  { card: fanCards[1], pos: 0 },
];

function TierTag({ tier, t }: { tier: "free" | "plus"; t: Dictionary["decks"] }) {
  return (
    <span className={`tag ${tier === "plus" ? "tag--plus" : "tag--free"}`}>
      {tier === "plus" && <Icon name="sparkle" size={12} />}
      {tier === "plus" ? t.plus : t.free}
    </span>
  );
}

/**
 * Cinta infinita con los 22 arcanos mayores, alternando barajas históricas.
 * Decorativa: una sola etiqueta para lectores de pantalla. Con reduced-motion queda como fila desplazable.
 */
function Majors({ label }: { label: string }) {
  const rows = [0, 2].map((offset) =>
    Array.from({ length: 22 }, (_, n) => majorCard(historicDecks[(n + offset) % historicDecks.length].folder, offset ? 21 - n : n)),
  );
  return (
    <div className="majors" role="img" aria-label={label}>
      {rows.map((row, r) => (
        <div key={r} className={`majors__row${r ? " majors__row--rev" : ""}`}>
          <div className="majors__track">
            {[...row, ...row].map((src, i) => (
              <img key={i} src={src} alt="" width={300} height={530} loading="lazy" decoding="async" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Decks({ t }: { t: Dictionary }) {
  const d = t.decks;
  const originals = decks.filter((deck) => !deck.folder);
  return (
    <section id="barajas" className="section section--ink" data-section="decks" aria-labelledby="decks-title">
      <div className="container">
        <div className="section__head section__head--split">
          <div className="section__title">
            <Chapter n="III">{t.nav.decks}</Chapter>
            <h2 id="decks-title" className="h2">{d.title}</h2>
          </div>
          <p className="lead">{d.lead}</p>
        </div>

        <div className="decks-group">
          <div className="decks-group__head">
            <h3 className="decks-group__title">{d.historic}</h3>
            <p className="micro">{d.historicLead}</p>
          </div>
          <ul className="fans">
            {historicDecks.map((deck) => {
              const item = d.items[deck.id];
              return (
                <li key={deck.id} className="fan-deck">
                  <div className="fan" role="img" aria-label={fill(d.fanAlt, { deck: item.name })}>
                    {fanSlots.map(({ card, pos }) => (
                      <img
                        key={card}
                        src={majorCard(deck.folder, card)}
                        alt=""
                        width={300}
                        height={530}
                        loading="lazy"
                        decoding="async"
                        className="fan__card"
                        style={{ "--pos": pos } as React.CSSProperties}
                      />
                    ))}
                  </div>
                  <div className="deck__meta">
                    <h4 className="deck__name">{item.name}</h4>
                    <p className="deck__detail">{item.detail}</p>
                    <TierTag tier={deck.tier} t={d} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="decks-group">
          <div className="decks-group__head">
            <h3 className="decks-group__title">{d.originals}</h3>
          </div>
          <ul className="originals">
            {originals.map((deck) => {
              const item = d.items[deck.id];
              return (
                <li key={deck.id} className="original">
                  <TiltCard className="original__card">
                    <CardArt style={deck.style} label={d.starName} id={deck.id} />
                  </TiltCard>
                  <div className="deck__meta">
                    <h4 className="deck__name">{item.name}</h4>
                    <p className="deck__detail">{item.detail}</p>
                    <TierTag tier={deck.tier} t={d} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <Majors label={d.majorsLabel} />
    </section>
  );
}
