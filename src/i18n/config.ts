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
