export const locales = ["es", "en", "pt", "fr", "it"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

/** Código BCP-47 para `<html lang>`, `hreflang` y `Intl`. La ruta de portugués es /pt/ pero el idioma es pt-BR. */
export const htmlLang: Record<Locale, string> = {
  es: "es",
  en: "en",
  pt: "pt-BR",
  fr: "fr",
  it: "it",
};

/**
 * Códigos `hreflang` con los que se anuncia cada idioma. El portugués va también como `pt` genérico: con solo
 * `pt-BR`, quien busca en portugués desde Portugal no encaja en ninguno y Google le da el `x-default` (español).
 */
export const hreflangCodes: Record<Locale, readonly string[]> = {
  es: ["es"],
  en: ["en"],
  pt: ["pt-BR", "pt"],
  fr: ["fr"],
  it: ["it"],
};

/**
 * `{ idioma: URL }` → `{ código hreflang: URL }`, para `alternates.languages` y el sitemap. Los idiomas que
 * faltan en `paths` (una guía sin traducir) no salen. `x-default` se añade aparte.
 */
export function hreflangs(paths: Partial<Record<Locale, string>>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of locales) {
    const url = paths[l];
    if (url) for (const code of hreflangCodes[l]) out[code] = url;
  }
  return out;
}

/** `og:locale` de cada idioma: Open Graph lo pide como `idioma_PAÍS`. */
export const ogLocale: Record<Locale, string> = {
  es: "es_ES",
  en: "en_US",
  pt: "pt_BR",
  fr: "fr_FR",
  it: "it_IT",
};

/** Nombre de cada idioma en su propia lengua (selector de idioma). */
export const localeNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
  pt: "Português",
  fr: "Français",
  it: "Italiano",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
