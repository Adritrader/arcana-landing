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
  /** Contenedor de Google Tag Manager. `NEXT_PUBLIC_GTM_ID=""` lo desactiva (p. ej. en local). */
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-WBM7DNJF",
  /** Meta `google-site-verification` de Google Search Console. */
  googleVerification: "NT-5HSfZlo3KEzjMHBc2Xigghl-i0o_0HugdoZp6Ah4",
  /** Perfiles en redes (URL completas). Salen en el JSON-LD `Organization` (`sameAs`). */
  social: [] as string[],
};

/**
 * Datos del titular para el aviso legal (art. 10 LSSI) y la política de privacidad.
 * Rellenar antes de lanzar: los campos vacíos no se muestran en la página.
 */
export const owner = {
  name: site.company,
  /** NIF o CIF. */
  taxId: "",
  /** Domicilio (calle, número, CP, ciudad, país). */
  address: "",
  /** Datos del Registro Mercantil, si es una sociedad. */
  registry: "",
};

/**
 * Imagen para compartir de cada idioma (1200×630). La genera `npm run og` en `public/og/` como PNG
 * estático: con extensión, el hosting la sirve como `image/png` y sin redirecciones.
 */
export const ogImage = (l: Locale, alt: string) => ({ url: `/og/${l}.png`, width: 1200, height: 630, type: "image/png", alt });

/** Fecha de la última revisión de los textos legales (AAAA-MM-DD). */
export const legalUpdated = "2026-12-15";

/** Dirección de la app web sin protocolo (`app.mistiquetarot.com`), para mostrarla en la página. */
const appLocation = new URL(site.webAppUrl, site.url);
export const webAppHost = (appLocation.host + appLocation.pathname).replace(/\/$/, "");

/**
 * Significados de las cartas: páginas SEO que publica la app web (`npm run seo` en el repo de la app).
 * La ruta sale de `scripts/seo-texts.ts` de la app: `tarot` en todos los idiomas menos en italiano.
 */
export const meaningsUrl = (l: Locale) => `${site.webAppUrl}/${l}/${l === "it" ? "tarocchi" : "tarot"}/`;

/** Página de una carta en la app web (`slug` y ruta, tal como los copia `npm run sync:tarot`). */
export const cardUrl = (l: Locale, path: string, slug: string) => `${site.webAppUrl}/${l}/${path}/${slug}/`;

/**
 * Enlace a la app web. Cada CTA lleva su propio `utm_content` para unir el embudo
 * landing → app_open → daily_reveal; `extra` añade parámetros propios de la app (p. ej. `paywall`).
 */
export function appUrl(cta: string, extra: Record<string, string> = {}): string {
  const q = new URLSearchParams({ utm_source: "landing", utm_medium: "web", utm_content: cta, ...extra });
  return `${site.webAppUrl}/?${q}`;
}
