import { stats } from "@/config/content";
import type { Dictionary } from "@/i18n";

/**
 * Franja de prueba social. Mientras no haya reseñas usa datos del producto.
 * Cuando existan, añadir aquí la valoración media de tiendas y el nº de cartas reveladas
 * (y `aggregateRating` en el JSON-LD de `app/[lang]/page.tsx`).
 */
export function Stats({ t }: { t: Dictionary }) {
  const items = [
    { n: stats.cards, label: t.stats.cards },
    { n: stats.languages, label: t.stats.languages },
    { n: stats.decks, label: t.stats.decks },
    { n: stats.spreads, label: t.stats.spreads },
  ];
  return (
    <section className="stats" data-section="stats" aria-label="Mistique">
      <ul className="container stats__list">
        {items.map((i) => (
          <li key={i.label}>
            <strong data-count={i.n}>{i.n}</strong> <span>{i.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
