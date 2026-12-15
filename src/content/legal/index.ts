import type { Locale } from "@/i18n/config";
import en from "./en";
import es from "./es";
import fr from "./fr";
import it from "./it";
import pt from "./pt";
import type { LegalContent } from "./types";

/**
 * Textos legales por idioma. Son una base redactada para Mistique (RGPD, LSSI y normativa de
 * consumo española): que los revise un abogado antes de lanzar. El español es la referencia.
 */
export const legalContent: Record<Locale, LegalContent> = { es, en, pt, fr, it };

export type { Block, LegalContent, LegalDoc, LegalSection } from "./types";
