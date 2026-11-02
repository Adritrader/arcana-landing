/**
 * Datos de producto (no textos). Copiados de la app:
 *  - tiradas: `shared/spreads.ts`
 *  - barajas: catálogo de `public/decks/`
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
 * `image`: ruta a la carta exportada con `npm run cards` (p. ej. "/decks/celeste-17.webp").
 * Mientras esté vacía, la landing dibuja una carta ilustrada con la paleta de la baraja.
 * Legal: para Rider-Waite-Smith usar SOLO el escaneo de 1909 de `public/decks/`.
 */
export const decks = [
  { id: "celeste", tier: "free", style: "celeste", image: "" },
  { id: "classic", tier: "free", style: "parchment", image: "" },
  { id: "rws", tier: "plus", style: "rws", image: "" },
  { id: "dodal", tier: "plus", style: "marseille", image: "" },
  { id: "solesio", tier: "plus", style: "piedmont", image: "" },
  { id: "paris", tier: "plus", style: "paris", image: "" },
] as const satisfies readonly { id: string; tier: Tier; style: string; image: string }[];

export type DeckId = (typeof decks)[number]["id"];
export type DeckStyle = (typeof decks)[number]["style"];

export const stats = { cards: 78, languages: 5, decks: decks.length, spreads: spreads.length };
