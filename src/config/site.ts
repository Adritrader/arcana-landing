import type { Locale } from "@/i18n/config";

/**
 * Configuración central de la landing. Todo lo que cambia entre entornos sale de
 * variables de entorno (ver `.env.example`); lo demás se edita aquí, en un solo sitio.
 *
 * De momento Mistique es solo web: todos los CTA llevan a la app web (`webAppUrl`).
 */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://mistiquetarot.com").replace(/\/$/, ""),
  name: "Mistique Tarot",
  company: "VD Digital Solutions",
  webAppUrl: (process.env.NEXT_PUBLIC_WEB_APP_URL || "https://app.mistiquetarot.com").replace(/\/$/, ""),
  contactEmail: "hola@mistiquetarot.com",
};

/** Dirección de la app web sin protocolo (`app.mistiquetarot.com`), para mostrarla en la página. */
const appLocation = new URL(site.webAppUrl, site.url);
export const webAppHost = (appLocation.host + appLocation.pathname).replace(/\/$/, "");

/** Rutas ya existentes en la web pública (índice SEO de `npm run seo` y páginas legales). */
export const paths = {
  meanings: (l: Locale) => `/${l}/tarot/`,
  terms: (l: Locale) => `/${l}/terminos/`,
  privacy: (l: Locale) => `/${l}/privacidad/`,
};

/**
 * Enlace a la app web. Cada CTA lleva su propio `utm_content` para unir el embudo
 * landing → app_open → daily_reveal; `extra` añade parámetros propios de la app (p. ej. `paywall`).
 */
export function appUrl(cta: string, extra: Record<string, string> = {}): string {
  const q = new URLSearchParams({ utm_source: "landing", utm_medium: "web", utm_content: cta, ...extra });
  return `${site.webAppUrl}/?${q}`;
}
