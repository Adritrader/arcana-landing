import type { Locale } from "./config";

/**
 * Páginas secundarias (legales, newsletter y contacto) con la ruta traducida a cada idioma.
 * `/es/terminos/` y `/es/privacidad/` se mantienen: son las que ya enlazaba la app.
 */
export const pageKeys = ["terms", "privacy", "cookies", "legal", "newsletter", "contact"] as const;
export type PageKey = (typeof pageKeys)[number];
export type LegalKey = Extract<PageKey, "terms" | "privacy" | "cookies" | "legal">;

export const slugs: Record<PageKey, Record<Locale, string>> = {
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

export const isLegal = (key: PageKey): key is LegalKey => key !== "newsletter" && key !== "contact";
