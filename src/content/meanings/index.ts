import { locales, type Locale } from "@/i18n/config";
import type { Suit, YesNo } from "../cards.generated";
import en from "./en.json";
import es from "./es.json";
import fr from "./fr.json";
import it from "./it.json";
import pt from "./pt.json";

/**
 * Páginas de significado de las 78 cartas (`/es/tarot/la-estrella/`, `/it/tarocchi/la-stella/`…).
 * Los textos y las imágenes los copia de la app `npm run sync:cards`: no se editan aquí.
 * Solo los importan las páginas de significados (componentes de servidor), así que no pesan en el navegador.
 */
export type Meaning = {
  id: string;
  slug: string;
  name: string;
  numeral: string;
  major: boolean;
  suit?: Suit;
  astro?: string;
  element: string;
  up: string[];
  rev: string[];
  meaningUp: string;
  meaningRev: string;
  love: string;
  work: string;
  advice: string;
  yesNo: YesNo;
  facts: [string, string][];
  symbols: string;
  history: string;
};

export type MeaningLabels = {
  love: string;
  work: string;
  yesNo: string;
  yes: string;
  no: string;
  maybe: string;
  correspondences: string;
  symbols: string;
  symbolsNote: string;
  history: string;
};

export type Meanings = { updated: string; labels: MeaningLabels; suits: Record<Suit, string>; cards: Meaning[] };

const DATA = { es, en, pt, fr, it } as unknown as Record<Locale, Meanings>;

export const meaningsOf = (lang: Locale) => DATA[lang];

/**
 * Fecha en que se publicaron las cartas en esta web (`datePublished` del JSON-LD y `article:published_time`).
 * Antes estaban en la app; la fecha de actualización (`updated`) sí cambia con cada `npm run sync:cards`.
 */
export const MEANINGS_PUBLISHED = "2026-12-16";

/** El italiano usa `tarocchi`; el resto, `tarot` (las mismas URL que tenían en la app). */
export const meaningsSegment = (lang: Locale) => (lang === "it" ? "tarocchi" : "tarot");
export const meaningsPath = (lang: Locale) => `/${lang}/${meaningsSegment(lang)}/`;
export const meaningPath = (lang: Locale, slug: string) => `${meaningsPath(lang)}${slug}/`;
export const meaningImage = (lang: Locale, id: string) => `/img/cards/${lang}/${id}.webp`;

export const getMeaning = (lang: Locale, slug: string) => DATA[lang].cards.find((c) => c.slug === slug);

/** La misma carta en cada idioma (para el hreflang y el selector de idioma). */
export const meaningLanguages = (id: string) =>
  Object.fromEntries(locales.map((l) => [l, meaningPath(l, DATA[l].cards.find((c) => c.id === id)!.slug)])) as Record<Locale, string>;

export const SUIT_ORDER: Suit[] = ["bastos", "copas", "espadas", "oros"];
