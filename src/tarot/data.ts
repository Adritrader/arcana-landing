import type { Locale } from "@/i18n/config";
import type { TarotData } from ".";
import en from "./data/en.json";
import es from "./data/es.json";
import fr from "./data/fr.json";
import it from "./data/it.json";
import pt from "./data/pt.json";

/**
 * Textos de las cartas por idioma, copiados de la app con `npm run sync:tarot`.
 * Úsalo solo en componentes de servidor: al cliente se pasa el idioma de la página como prop,
 * para no meter los cinco idiomas en el JavaScript.
 */
const all = { es, en, pt, fr, it } as unknown as Record<Locale, TarotData>;

export const tarotData = (lang: Locale): TarotData => all[lang];
