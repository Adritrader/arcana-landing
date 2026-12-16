import { majorCard } from "@/config/content";
import { meaningsUrl } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { CARDS, type CardInfo, type YesNo } from "./cards.generated";

export { CARDS, SUIT_NAMES, type CardInfo, type Suit, type YesNo } from "./cards.generated";

const byId = new Map(CARDS.map((c) => [c.id, c]));

export function cardById(id: string): CardInfo {
  const c = byId.get(id);
  if (!c) throw new Error(`Carta desconocida: ${id}`);
  return c;
}

/** Página de significado de la carta (la publica la app web). `index` es el índice de las 78. */
export const cardUrl = (id: string, lang: Locale) =>
  id === "index" ? meaningsUrl(lang) : `${meaningsUrl(lang)}${cardById(id).text[lang].slug}/`;

/** Imagen del arcano mayor en la baraja Rider-Waite-Smith de 1909 (los menores no tienen imagen en la landing). */
export const cardImage = (id: string) => (id.startsWith("m") ? majorCard("rws-1909", Number(id.slice(1))) : null);

const ROMAN: [number, string][] = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
export function roman(n: number): string {
  if (n === 0) return "0";
  let out = "";
  for (const [v, s] of ROMAN) while (n >= v) (out += s), (n -= v);
  return out;
}

/** La misma regla que la app (`shared/consult.ts`): invertida, la respuesta baja un escalón. */
export const reversedYesNo = (y: YesNo): YesNo => (y === "sí" ? "quizás" : "no");

/** Cuántas cartas se inclinan por cada respuesta (derechas). */
export const yesNoCount = CARDS.reduce(
  (acc, c) => ({ ...acc, [c.yesNo]: acc[c.yesNo] + 1 }),
  { "sí": 0, no: 0, "quizás": 0 } as Record<YesNo, number>,
);
