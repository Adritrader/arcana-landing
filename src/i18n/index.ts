import type { Locale } from "./config";
import es, { type Dictionary } from "./dictionaries/es";
import en from "./dictionaries/en";
import pt from "./dictionaries/pt";
import fr from "./dictionaries/fr";
import it from "./dictionaries/it";

export const dictionaries: Record<Locale, Dictionary> = { es, en, pt, fr, it };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Sustituye marcadores `{clave}` por valores. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => (k in values ? String(values[k]) : `{${k}}`));
}

export type { Dictionary };
