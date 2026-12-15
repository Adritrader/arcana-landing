// Copiado de la app (shared/consult.ts) por scripts/sync-tarot.ts. No editar aquí.
/**
 * Consultas: el usuario elige un tema, escribe su pregunta y un plazo; la app
 * elige la tirada adecuada y, al revelar, calcula hacia dónde apuntan las cartas.
 * Lo usan la app (para la predicción) y el servidor (para validar la consulta).
 */
export type YesNo = 'sí' | 'no' | 'quizás';

export const TOPICS = ['amor', 'trabajo', 'dinero', 'bienestar', 'general', 'sino'] as const;
export type Topic = (typeof TOPICS)[number];

export const HORIZONS = ['semanas', 'mes', 'trimestre', 'ano'] as const;
export type Horizon = (typeof HORIZONS)[number];

export const isTopic = (x: unknown): x is Topic => TOPICS.includes(x as Topic);
export const isHorizon = (x: unknown): x is Horizon => HORIZONS.includes(x as Horizon);

/** Tirada que usa cada tema. */
export const TOPIC_SPREAD: Record<Topic, string> = {
  amor: 'amor',
  trabajo: 'camino',
  dinero: 'camino',
  bienestar: 'mente',
  general: 'tres',
  sino: 'si-no',
};

/** Qué texto de cada carta se lee para cada tema. */
export const TOPIC_TEXT: Record<Topic, 'love' | 'work' | 'meaning'> = {
  amor: 'love',
  trabajo: 'work',
  dinero: 'work',
  bienestar: 'meaning',
  general: 'meaning',
  sino: 'meaning',
};

export type Verdict = 'muy-favorable' | 'favorable' | 'incierto' | 'obstaculos' | 'desfavorable';

/** Sí/no efectivo de una carta: invertida, se rebaja un escalón. */
export function effectiveYesNo(y: YesNo, reversed: boolean): YesNo {
  if (!reversed) return y;
  return y === 'sí' ? 'quizás' : 'no';
}

const VALUE: Record<YesNo, number> = { sí: 1, quizás: 0, no: -1 };

/**
 * Tendencia de una tirada de -1 (todo en contra) a 1 (todo a favor).
 * La última posición (el resultado) pesa el doble.
 */
export function tendency(cards: { yesNo: YesNo; reversed: boolean }[]): number {
  if (!cards.length) return 0;
  let sum = 0;
  let weight = 0;
  cards.forEach((c, i) => {
    const w = i === cards.length - 1 && cards.length > 1 ? 2 : 1;
    sum += VALUE[effectiveYesNo(c.yesNo, c.reversed)] * w;
    weight += w;
  });
  return sum / weight;
}

export function verdictOf(t: number): Verdict {
  if (t >= 0.5) return 'muy-favorable';
  if (t >= 0.15) return 'favorable';
  if (t > -0.15) return 'incierto';
  if (t > -0.5) return 'obstaculos';
  return 'desfavorable';
}

/** Tendencia en porcentaje (0–100) para el medidor. */
export const tendencyPct = (t: number) => Math.round(((t + 1) / 2) * 100);
