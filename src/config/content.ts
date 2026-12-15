/**
 * Datos de producto (no textos). Copiados de la app:
 *  - tiradas: `shared/spreads.ts`
 *  - barajas: catálogo de `assets/decks/` (escaneos originales, no se publican)
 * Si cambian en la app, actualizar aquí. Los nombres traducidos viven en los diccionarios.
 */

export type Tier = "free" | "plus";

export const spreads = [
  { id: "yesNo", cards: 1, tier: "free" },
  { id: "ppf", cards: 3, tier: "free" },
  { id: "mbs", cards: 3, tier: "free" },
  { id: "path", cards: 4, tier: "free" },
  { id: "heart", cards: 5, tier: "free" },
  { id: "lunar", cards: 4, tier: "plus", lunarOnly: true },
  { id: "crossroads", cards: 5, tier: "plus" },
  { id: "horseshoe", cards: 7, tier: "plus" },
  { id: "celtic", cards: 10, tier: "plus" },
  { id: "year", cards: 12, tier: "plus" },
] as const satisfies readonly { id: string; cards: number; tier: Tier; lunarOnly?: boolean }[];

export type SpreadId = (typeof spreads)[number]["id"];

/**
 * `folder`: carpeta de la baraja en `assets/decks/` (escaneos históricos). Las versiones ligeras
 * que usa la landing salen de `npm run cards:landing` en `public/cards/<folder>/`.
 * Las barajas originales (sin carpeta) se dibujan en SVG con la paleta de `style`.
 * Legal: para Rider-Waite-Smith usar SOLO el escaneo de 1909.
 */
export const decks = [
  { id: "celeste", tier: "free", style: "celeste", folder: "" },
  { id: "classic", tier: "free", style: "parchment", folder: "" },
  { id: "rws", tier: "plus", style: "rws", folder: "rws-1909" },
  { id: "dodal", tier: "plus", style: "marseille", folder: "marsella-1701" },
  { id: "solesio", tier: "plus", style: "piedmont", folder: "piamontes-1865" },
  { id: "paris", tier: "plus", style: "paris", folder: "parisino-1600" },
] as const satisfies readonly { id: string; tier: Tier; style: string; folder: string }[];

export type DeckId = (typeof decks)[number]["id"];
export type DeckStyle = (typeof decks)[number]["style"];

export const historicDecks = decks.filter((d) => d.folder !== "");

/** Ruta a un arcano mayor (0–21) en versión ligera. */
export const majorCard = (folder: string, n: number) => `/cards/${folder}/m${String(n).padStart(2, "0")}.webp`;

/** Arcanos del abanico de cada baraja (El Mago, El Sol, El Mundo). */
export const fanCards = [1, 19, 21] as const;

export const stats = { cards: 78, languages: 5, decks: decks.length, spreads: spreads.length };
