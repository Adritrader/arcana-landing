import type { Locale } from "./config";

/**
 * Páginas secundarias (tiradas gratis, legales, newsletter y contacto) con la ruta traducida a cada idioma.
 * `/es/terminos/` y `/es/privacidad/` se mantienen: son las que ya enlazaba la app.
 */
export const pageKeys = ["daily", "yesno", "three", "love", "terms", "privacy", "cookies", "legal", "newsletter", "contact"] as const;
export type PageKey = (typeof pageKeys)[number];
export type LegalKey = Extract<PageKey, "terms" | "privacy" | "cookies" | "legal">;
export type ToolPageKey = Extract<PageKey, "daily" | "yesno" | "three" | "love">;

export const slugs: Record<PageKey, Record<Locale, string>> = {
  daily: { es: "carta-del-dia", en: "tarot-card-of-the-day", pt: "carta-do-dia", fr: "carte-du-jour", it: "carta-del-giorno" },
  yesno: { es: "tarot-si-o-no", en: "yes-or-no-tarot", pt: "tarot-sim-ou-nao", fr: "tarot-oui-non", it: "tarocchi-si-o-no" },
  three: { es: "tirada-tres-cartas", en: "three-card-tarot", pt: "tiragem-tres-cartas", fr: "tirage-trois-cartes", it: "stesa-tre-carte" },
  love: { es: "tarot-del-amor", en: "love-tarot", pt: "tarot-do-amor", fr: "tarot-amour", it: "tarocchi-amore" },
  terms: { es: "terminos", en: "terms", pt: "termos", fr: "conditions", it: "termini" },
  privacy: { es: "privacidad", en: "privacy", pt: "privacidade", fr: "confidentialite", it: "privacy" },
  cookies: { es: "cookies", en: "cookies", pt: "cookies", fr: "cookies", it: "cookie" },
  legal: { es: "aviso-legal", en: "legal-notice", pt: "aviso-legal", fr: "mentions-legales", it: "note-legali" },
  newsletter: { es: "newsletter", en: "newsletter", pt: "newsletter", fr: "newsletter", it: "newsletter" },
  contact: { es: "contacto", en: "contact", pt: "contato", fr: "contact", it: "contatti" },
};

export const pageUrl = (key: PageKey, lang: Locale) => `/${lang}/${slugs[key][lang]}/`;

export function pageFromSlug(lang: Locale, slug: string): PageKey | undefined {
  return pageKeys.find((k) => slugs[k][lang] === slug);
}

const legalKeys: readonly PageKey[] = ["terms", "privacy", "cookies", "legal"];
export const toolPageKeys: readonly ToolPageKey[] = ["daily", "yesno", "three", "love"];

export const isLegal = (key: PageKey): key is LegalKey => legalKeys.includes(key);
export const isTool = (key: PageKey): key is ToolPageKey => (toolPageKeys as readonly PageKey[]).includes(key);
