/**
 * Tiradas gratis de la landing: tipos y utilidades que se pueden usar en el cliente.
 * Los textos de las cartas (`data/<idioma>.json`) y la lógica (`shared/`) se copian de la app
 * con `npm run sync:tarot`: aquí no se escribe ni se genera ninguna interpretación.
 * Los textos de un idioma se cargan en el servidor (`tarot/data.ts`) y llegan al cliente como props.
 */
import type { YesNo } from "./shared/consult";

export type ToolKey = "yesno" | "daily" | "three" | "love";
export const toolKeys: readonly ToolKey[] = ["daily", "yesno", "three", "love"];

export type TarotCard = {
  id: string;
  name: string;
  numeral: string;
  major: boolean;
  suit?: "bastos" | "copas" | "espadas" | "oros";
  element: "fuego" | "agua" | "aire" | "tierra";
  astro?: string;
  up: string[];
  rev: string[];
  meaningUp: string;
  meaningRev: string;
  love: string;
  work: string;
  advice: string;
  yesNo: YesNo;
  slug: string;
};

type Verdicts = Record<"muy-favorable" | "favorable" | "incierto" | "obstaculos" | "desfavorable", string>;
type Spread = { name: string; description: string; prompt: string; positions: [string, string][] };

export type TarotData = {
  lang: string;
  meaningsPath: string;
  cards: TarotCard[];
  suitName: Record<string, string>;
  suitTheme: Record<string, string>;
  element: Record<string, string>;
  ui: {
    yes: string;
    no: string;
    maybe: string;
    reversed: string;
    upright: string;
    synthesisTitle: string;
    closing: string;
    synthesis: Record<string, string>;
    spreads: Record<"si-no" | "tres" | "amor", Spread>;
    predictionTitle: string;
    today: string;
    verdicts: Verdicts;
    tendency: string;
    headline: { amor: Verdicts; general: Verdicts };
    card: { meaning: string; love: string; work: string; yesNo: string; advice: string };
    explain: { tendencyTitle: string; tendencyBody: string; dignityTitle: string; dignityBody: string };
    dignitySummary: string;
  };
};

/** Cuántas cartas tiene cada tirada y qué tirada de la app usa (para las posiciones). */
export const toolSpread: Record<ToolKey, { cards: number; spread?: "si-no" | "tres" | "amor" }> = {
  daily: { cards: 1 },
  yesno: { cards: 1, spread: "si-no" },
  three: { cards: 3, spread: "tres" },
  love: { cards: 5, spread: "amor" },
};

/** Baraja de las tiradas: Rider-Waite-Smith de 1909 (dominio público), exportada por `npm run cards:landing`. */
export const cardImage = (id: string) => `/cards/rws-1909/${id}.webp`;

/** Probabilidad de que una carta salga invertida: la misma que usa la app. */
export const REVERSED_CHANCE = 0.28;

/**
 * Sustituye `{{x}}` (textos de la app, como i18next) y `{x}` (diccionarios de la landing) por su valor.
 * Aquí y no en `@/i18n`, que arrastraría los cinco diccionarios al JavaScript del cliente.
 */
export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{\{?(\w+)\}?\}/g, (m, k) => (k in vars ? String(vars[k]) : m));

/** Número de un arcano menor (1 = As … 14 = Rey) a partir de su id (`copas-05`). */
export const minorNumber = (c: TarotCard) => (c.major ? 0 : Number(c.id.slice(-2)));
