// Copiado de la app (shared/reading.ts) por scripts/sync-tarot.ts. No editar aquí.
/**
 * Análisis de una tirada: las "variables" que hacen la lectura precisa.
 *
 * - Dignidades elementales (Golden Dawn): cada carta se lee junto a sus
 *   vecinas. Mismo elemento o elementos amigos (fuego–aire, agua–tierra) la
 *   refuerzan; elementos contrarios (fuego–agua, aire–tierra) la debilitan.
 * - Ritmo: cada palo marca una velocidad (bastos días, espadas semanas,
 *   copas meses, oros años); los arcanos mayores señalan un momento clave.
 * - Tendencia: el sí/quizás/no de cada carta, ponderado por su dignidad y
 *   por su posición (el resultado cuenta doble).
 */
import { verdictOf, tendencyPct, type Horizon, type Verdict } from './consult';
import { cardElement, cardYesNo, isMajor, type CardElement, type YesNoValue } from './deck';

export type Dignity = 'fortalecida' | 'neutra' | 'debilitada';
export type Relation = 'igual' | 'amigo' | 'neutro' | 'contrario';
export type Pace = 'dias' | 'semanas' | 'meses' | 'anos';

const FRIEND: Record<CardElement, CardElement> = { fuego: 'aire', aire: 'fuego', agua: 'tierra', tierra: 'agua' };
const ENEMY: Record<CardElement, CardElement> = { fuego: 'agua', agua: 'fuego', aire: 'tierra', tierra: 'aire' };

export function relation(a: CardElement, b: CardElement): Relation {
  if (a === b) return 'igual';
  if (FRIEND[a] === b) return 'amigo';
  if (ENEMY[a] === b) return 'contrario';
  return 'neutro';
}

export const PACE_OF: Record<CardElement, Pace> = { fuego: 'dias', aire: 'semanas', agua: 'meses', tierra: 'anos' };
const PACE_ORDER: Pace[] = ['dias', 'semanas', 'meses', 'anos'];
const HORIZON_PACE: Record<Horizon, Pace> = { semanas: 'semanas', mes: 'semanas', trimestre: 'meses', ano: 'meses' };

export interface CardAnalysis {
  cardId: string;
  reversed: boolean;
  element: CardElement;
  major: boolean;
  dignity: Dignity;
  /** Peso en la tendencia (dignidad × posición). */
  weight: number;
  yesNo: YesNoValue;
}

export interface ReadingAnalysis {
  cards: CardAnalysis[];
  tendency: number;
  pct: number;
  verdict: Verdict;
  elements: Record<CardElement, number>;
  dominant: CardElement | null;
  majors: number;
  reversed: number;
  /** Ritmo de los acontecimientos según los palos. */
  pace: Pace | null;
  /** Ritmo frente al plazo elegido: antes, a tiempo o más tarde de lo esperado. */
  paceVsHorizon?: 'antes' | 'atiempo' | 'despues';
  /** Relación del elemento dominante con el del usuario (si se conoce). */
  personal?: Relation;
}

const effective = (y: YesNoValue, reversed: boolean): YesNoValue => (!reversed ? y : y === 'sí' ? 'quizás' : 'no');
const VALUE: Record<YesNoValue, number> = { sí: 1, quizás: 0, no: -1 };

function dignityOf(el: CardElement, neighbors: CardElement[]): Dignity {
  const rel = neighbors.map((n) => relation(el, n));
  const bad = rel.filter((r) => r === 'contrario').length;
  const good = rel.filter((r) => r === 'igual' || r === 'amigo').length;
  if (bad > good) return 'debilitada';
  if (good > 0 && bad === 0) return 'fortalecida';
  return 'neutra';
}

const DIGNITY_WEIGHT: Record<Dignity, number> = { fortalecida: 1.5, neutra: 1, debilitada: 0.5 };

export function analyze(drawn: { cardId: string; reversed: boolean }[], opts: { horizon?: Horizon; userElement?: CardElement } = {}): ReadingAnalysis {
  const els = drawn.map((d) => cardElement(d.cardId));
  const cards: CardAnalysis[] = drawn.map((d, i) => {
    const neighbors = [els[i - 1], els[i + 1]].filter(Boolean) as CardElement[];
    const dignity = drawn.length > 1 ? dignityOf(els[i], neighbors) : 'neutra';
    const outcome = i === drawn.length - 1 && drawn.length > 1 ? 2 : 1;
    return {
      cardId: d.cardId,
      reversed: d.reversed,
      element: els[i],
      major: isMajor(d.cardId),
      dignity,
      weight: DIGNITY_WEIGHT[dignity] * outcome,
      yesNo: effective(cardYesNo(d.cardId), d.reversed),
    };
  });

  const totalW = cards.reduce((s, c) => s + c.weight, 0);
  const tendency = totalW ? cards.reduce((s, c) => s + VALUE[c.yesNo] * c.weight, 0) / totalW : 0;

  const elements: Record<CardElement, number> = { fuego: 0, agua: 0, aire: 0, tierra: 0 };
  els.forEach((e) => (elements[e] += 1));
  const ranked = (Object.entries(elements) as [CardElement, number][]).sort((a, b) => b[1] - a[1]);
  const dominant = ranked[0][1] > 0 && ranked[0][1] > ranked[1][1] ? ranked[0][0] : null;

  // El ritmo lo marcan los menores (los mayores hablan de destino, no de reloj).
  const minorEls = cards.filter((c) => !c.major).map((c) => c.element);
  let pace: Pace | null = null;
  if (minorEls.length) {
    const avg = minorEls.reduce((s, e) => s + PACE_ORDER.indexOf(PACE_OF[e]), 0) / minorEls.length;
    pace = PACE_ORDER[Math.round(avg)];
  }
  let paceVsHorizon: ReadingAnalysis['paceVsHorizon'];
  if (pace && opts.horizon) {
    const diff = PACE_ORDER.indexOf(pace) - PACE_ORDER.indexOf(HORIZON_PACE[opts.horizon]);
    paceVsHorizon = diff < 0 ? 'antes' : diff > 0 ? 'despues' : 'atiempo';
  }

  return {
    cards,
    tendency,
    pct: tendencyPct(tendency),
    verdict: verdictOf(tendency),
    elements,
    dominant,
    majors: cards.filter((c) => c.major).length,
    reversed: cards.filter((c) => c.reversed).length,
    pace,
    paceVsHorizon,
    personal: opts.userElement && dominant ? relation(opts.userElement, dominant) : undefined,
  };
}
