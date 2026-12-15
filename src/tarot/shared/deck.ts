// Copiado de la app (shared/deck.ts) por scripts/sync-tarot.ts. No editar aquí.
/** Ids de las 78 cartas, en el mismo orden que src/data/cards.ts. */
const SUITS = ['bastos', 'copas', 'espadas', 'oros'];

export const CARD_IDS: string[] = [
  ...Array.from({ length: 22 }, (_, i) => `m${String(i).padStart(2, '0')}`),
  ...SUITS.flatMap((s) => Array.from({ length: 14 }, (_, i) => `${s}-${String(i + 1).padStart(2, '0')}`)),
];

export const isMajor = (id: string) => id.startsWith('m');

export type CardElement = 'fuego' | 'agua' | 'aire' | 'tierra';
export type YesNoValue = 'sí' | 'no' | 'quizás';

export const SUIT_ELEMENT: Record<string, CardElement> = { bastos: 'fuego', copas: 'agua', espadas: 'aire', oros: 'tierra' };
/** Elemento de cada arcano mayor según su correspondencia astrológica (Golden Dawn). */
export const MAJOR_ELEMENT: CardElement[] = ['aire', 'aire', 'agua', 'tierra', 'fuego', 'tierra', 'aire', 'agua', 'fuego', 'tierra', 'fuego', 'aire', 'agua', 'agua', 'fuego', 'tierra', 'fuego', 'aire', 'agua', 'fuego', 'fuego', 'tierra'];
export const MAJOR_YESNO: YesNoValue[] = ['sí', 'sí', 'quizás', 'sí', 'sí', 'sí', 'sí', 'sí', 'sí', 'quizás', 'sí', 'quizás', 'quizás', 'no', 'sí', 'no', 'no', 'sí', 'quizás', 'sí', 'sí', 'sí'];
/** Sí/no de los menores, por palo, de As a Rey. */
export const MINOR_YESNO: Record<string, YesNoValue[]> = {
  bastos: ['sí', 'sí', 'sí', 'sí', 'quizás', 'sí', 'sí', 'sí', 'quizás', 'no', 'sí', 'sí', 'sí', 'sí'],
  copas: ['sí', 'sí', 'sí', 'quizás', 'no', 'sí', 'quizás', 'no', 'sí', 'sí', 'sí', 'sí', 'sí', 'sí'],
  espadas: ['sí', 'quizás', 'no', 'quizás', 'no', 'sí', 'no', 'no', 'no', 'no', 'quizás', 'sí', 'quizás', 'sí'],
  oros: ['sí', 'quizás', 'sí', 'quizás', 'no', 'sí', 'quizás', 'sí', 'sí', 'sí', 'sí', 'sí', 'sí', 'sí'],
};

/** Elemento de una carta por su id ("m05", "copas-03"). */
export function cardElement(id: string): CardElement {
  if (isMajor(id)) return MAJOR_ELEMENT[Number(id.slice(1))];
  return SUIT_ELEMENT[id.split('-')[0]];
}

export function cardYesNo(id: string): YesNoValue {
  if (isMajor(id)) return MAJOR_YESNO[Number(id.slice(1))];
  const [suit, n] = id.split('-');
  return MINOR_YESNO[suit][Number(n) - 1];
}
