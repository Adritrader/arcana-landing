/**
 * Lectura de conjunto de una tirada, con las mismas reglas que `src/lib/synthesis.ts` de la app
 * (peso de los arcanos mayores, palo dominante, invertidas, figuras de la corte y ases).
 * Sin IA: cada regla elige una frase de la app (`ui.synthesis`), escrita a mano en cada idioma.
 */
import { fill, minorNumber, type TarotCard, type TarotData } from ".";

export type Drawn = { card: TarotCard; reversed: boolean };

export function synthesisLines(drawn: Drawn[], data: TarotData): string[] {
  if (drawn.length < 3) return [];
  const s = data.ui.synthesis;
  const total = drawn.length;
  const cards = drawn.map((d) => d.card);
  const lines: string[] = [];

  const majors = cards.filter((c) => c.major).length;
  if (majors / total >= 0.5) lines.push(fill(s.majorsMany, { n: majors, total }));
  else if (majors === 0) lines.push(s.majorsNone);

  const bySuit = new Map<string, number>();
  for (const c of cards) if (c.suit) bySuit.set(c.suit, (bySuit.get(c.suit) ?? 0) + 1);
  const ranked = [...bySuit.entries()].sort((a, b) => b[1] - a[1]);
  if (ranked.length && ranked[0][1] >= 2 && (ranked.length === 1 || ranked[0][1] > ranked[1][1])) {
    const suit = ranked[0][0];
    lines.push(fill(s.dominant, { suit: data.suitName[suit], n: ranked[0][1], theme: data.suitTheme[suit] }));
  } else if (ranked.length >= 3 && total >= 5) {
    lines.push(s.balanced);
  }

  const reversed = drawn.filter((d) => d.reversed).length;
  if (reversed / total > 0.5) lines.push(fill(s.reversedMany, { n: reversed, total }));
  else if (reversed === 0) lines.push(s.reversedNone);

  const court = cards.filter((c) => minorNumber(c) >= 11).length;
  if (court >= 2) lines.push(fill(s.court, { n: court }));

  const aces = cards.filter((c) => minorNumber(c) === 1).length;
  if (aces >= 1) lines.push(fill(aces === 1 ? s.aces_one : s.aces_other, { count: aces }));

  return lines;
}
