/* eslint-disable @next/next/no-img-element */
import { decks } from "@/config/content";
import { fill, type Dictionary } from "@/i18n";
import { CardArt } from "./CardArt";
import { Icon } from "./Icon";
import { TiltCard } from "./TiltCard";

export function Decks({ t }: { t: Dictionary }) {
  const d = t.decks;
  return (
    <section id="barajas" className="section section--ink" data-section="decks" aria-labelledby="decks-title">
      <div className="container">
        <div className="section__head">
          <h2 id="decks-title" className="h2">{d.title}</h2>
          <p className="lead">{d.lead}</p>
        </div>
        <ul className="decks">
          {decks.map((deck) => {
            const item = d.items[deck.id];
            const alt = fill(d.cardAlt, { deck: item.name });
            return (
              <li key={deck.id} className="deck">
                <TiltCard>
                  {deck.image ? (
                    <img src={deck.image} alt={alt} width={300} height={500} loading="lazy" decoding="async" className="card-art" />
                  ) : (
                    <CardArt style={deck.style} label={d.starName} id={deck.id} />
                  )}
                </TiltCard>
                <div className="deck__meta">
                  <h3 className="deck__name">{item.name}</h3>
                  <p className="deck__detail">{item.detail}</p>
                  <span className={`tag ${deck.tier === "plus" ? "tag--plus" : "tag--free"}`}>
                    {deck.tier === "plus" && <Icon name="sparkle" size={12} />}
                    {deck.tier === "plus" ? d.plus : d.free}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
