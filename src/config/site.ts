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
  /**
   * Contenedor de Google Tag Manager, el mismo que la app (`site: 'landing'` / `'app'` los distingue).
   * `NEXT_PUBLIC_GTM_ID=""` lo desactiva (p. ej. en local). Hasta el 21-12-2026 la landing usaba `GTM-WBM7DNJF`.
   */
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-TLF8XKCL",
  /** Meta `google-site-verification` de Google Search Console. */
  googleVerification: "NT-5HSfZlo3KEzjMHBc2Xigghl-i0o_0HugdoZp6Ah4",
  /** Perfiles en redes (URL completas). Salen en el JSON-LD `Organization` (`sameAs`). */
  social: [] as string[],
  /**
   * Clave de IndexNow (Bing, Yandex, Seznam…): `npm run indexnow` avisa de las URL nuevas o cambiadas.
   * Es pública a propósito: el archivo `public/<clave>.txt` demuestra que el dominio es nuestro.
   */
  indexNowKey: "63546dd7b73f44ae9e19943678284a34",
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

/**
 * `<meta name="robots">` de las páginas públicas: indexar, y que Google y Bing puedan citar el texto sin límite
 * de longitud y enseñar la imagen grande (resultados, AI Overviews, Copilot). Lo heredan las páginas hijas;
 * `/admin/` y la 404 ponen el suyo.
 */
export const publicRobots = { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 } as const;

/** Fecha de la última revisión de los textos legales (AAAA-MM-DD). */
export const legalUpdated = "2026-12-21";

/** Dirección de la app web sin protocolo (`app.mistiquetarot.com`), para mostrarla en la página. */
const appLocation = new URL(site.webAppUrl, site.url);
export const webAppHost = (appLocation.host + appLocation.pathname).replace(/\/$/, "");

/**
 * Índice de los significados de las cartas, en esta web (`src/app/[lang]/tarot/`, `tarocchi` en italiano).
 * Hasta el 16-12-2026 vivían en la app (`app.mistiquetarot.com/xx/tarot/`), que ahora redirige aquí.
 */
export const meaningsUrl = (l: Locale) => `/${l}/${l === "it" ? "tarocchi" : "tarot"}/`;

/** Dónde está el botón que lleva a la app: `utm_medium` del enlace y `location` del evento `cta_click`. */
export type CtaLocation = "nav" | "hero" | "pricing" | "final" | "blog" | "card_page" | "card_index" | "offer";

/**
 * Modal de la oferta de inauguración (components/LaunchOffer.tsx): anuncia la prueba gratis del plan
 * anual (`TRIAL_DAYS` en config/pricing.ts, `STRIPE_TRIAL_DAYS` en las functions de la app) y lleva a
 * la app con `paywall=annual`. Sale una vez por visita, en la portada, el blog y las cartas.
 * - `enabled: false` lo quita.
 * - `until` (AAAA-MM-DD, último día incluido) lo apaga solo; `null` = sin fecha de fin. Sin fecha, el
 *   texto no puede decir «por tiempo limitado» ni meter prisa (sería publicidad engañosa).
 */
export const launchOffer: { enabled: boolean; until: string | null } = { enabled: true, until: null };

/**
 * Desde qué página se sale a la app: `page` va en `utm_campaign` y `lang` en `utm_content`.
 * `term` (`utm_term`) dice qué artículo o qué carta, en las páginas que lo tienen.
 */
export type AppFrom = { lang: Locale; page: "home" | "blog" | "card_page" | "card_index" | "legal"; term?: string };

/**
 * Enlace a la app web (README, «Analítica»). La app guarda los `utm_*` de la primera página de la visita y los
 * pone en sus eventos y en la sesión: así el panel sabe de dónde llega cada cuenta. `paywall=annual|monthly`
 * abre Mistique+ con ese plan elegido. Si la visita llegó a la landing con sus propios `utm_*` (una campaña),
 * `Analytics` los pone en lugar de estos al pulsar el enlace, para no perderla.
 */
export function appUrl(location: CtaLocation, from: AppFrom, extra: { paywall?: "annual" | "monthly" } = {}): string {
  const q = new URLSearchParams({ utm_source: "landing", utm_medium: location, utm_campaign: from.page, utm_content: from.lang });
  if (from.term) q.set("utm_term", from.term.slice(0, 100));
  if (extra.paywall) q.set("paywall", extra.paywall);
  return `${site.webAppUrl}/?${q}`;
}
