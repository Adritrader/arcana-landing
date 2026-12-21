import { site } from "@/config/site";

/**
 * Consentimiento de cookies (Consent Mode v2 de Google).
 *
 * La elección se guarda en la cookie `mistique_consent` (12 meses). En producción se pone en el
 * dominio raíz (`.mistiquetarot.com`): la app web la lee y la escribe con el mismo formato
 * (`src/services/consent.ts` en su repo), así que quien elige en una no vuelve a ver la pregunta en la otra.
 * El script de `<head>` (`components/GoogleTagManager.tsx`) la lee y carga GTM si ya hay permiso;
 * este módulo la escribe y arranca GTM, o le avisa, cuando cambia.
 *
 * Sin "use client": `GoogleTagManager` (componente de servidor) importa las constantes. Las funciones solo
 * se llaman en el navegador.
 */
export const CONSENT_COOKIE = "mistique_consent";
/**
 * Subir este número vuelve a preguntar a todo el mundo (p. ej. si se añaden cookies nuevas).
 * Si cambia, hay que cambiarlo también en la app (`VERSION` en `src/services/consent.ts`), o la app volverá a preguntar.
 */
export const CONSENT_VERSION = 1;
const MAX_AGE = 60 * 60 * 24 * 365;
/** Evento de ventana que abre el panel de cookies desde cualquier botón. */
export const OPEN_EVENT = "mistique:cookies";
/** Evento de ventana al guardar una elección (`detail`: `Consent`), para la analítica que no va por GTM. */
export const CHANGE_EVENT = "mistique:consent";
/** Almacenamiento de sesión con los `utm_*` de la campaña de la visita (`Analytics`). Es analítica. */
export const UTM_STORAGE_KEY = "mistique_utm";

export type Consent = { analytics: boolean; marketing: boolean };

type Stored = { v: number; a: boolean; m: boolean; t: number };

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    /** GTM ya está cargado (lo pone `__mistiqueGtmStart`). */
    __mistiqueGtm?: boolean;
    /** Carga GTM con el consentimiento dado. La define el script de `<head>`; no existe en `next dev`. */
    __mistiqueGtmStart?: (marketing: boolean) => void;
  }
}

export function readConsent(): Consent | null {
  try {
    const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`));
    if (!m) return null;
    const s = JSON.parse(decodeURIComponent(m[1])) as Stored;
    if (s.v !== CONSENT_VERSION) return null;
    return { analytics: Boolean(s.a), marketing: Boolean(s.m) };
  } catch {
    return null;
  }
}

/** `.mistiquetarot.com` si estamos en ese dominio o en un subdominio; si no (local, previews), nada. */
function cookieDomain(): string {
  const root = new URL(site.url).hostname.replace(/^www\./, "");
  const host = location.hostname;
  return host === root || host.endsWith(`.${root}`) ? `; domain=${root}` : "";
}

export function saveConsent(c: Consent) {
  const value: Stored = { v: CONSENT_VERSION, a: c.analytics, m: c.marketing, t: Date.now() };
  const secure = location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(value))}; max-age=${MAX_AGE}; path=/; samesite=lax${cookieDomain()}${secure}`;
  applyConsent(c);
  clearCookies(c);
  window.dispatchEvent(new CustomEvent<Consent>(CHANGE_EVENT, { detail: c }));
}

/**
 * Lleva la elección a Google Tag Manager, igual que la app:
 * - con analítica y sin GTM cargado, lo carga (con publicidad solo si también la aceptó);
 * - con GTM ya cargado, actualiza el modo de consentimiento;
 * - sin analítica, GTM no se carga, y si ya lo estaba deja de usar cookies.
 */
export function applyConsent(c: Consent) {
  const g = (b: boolean) => (b ? "granted" : "denied");
  if (c.analytics && !window.__mistiqueGtm) {
    window.__mistiqueGtmStart?.(c.marketing);
    return;
  }
  if (!window.__mistiqueGtm) return;
  window.gtag?.("consent", "update", {
    analytics_storage: g(c.analytics),
    ad_storage: g(c.analytics && c.marketing),
    ad_user_data: g(c.analytics && c.marketing),
    ad_personalization: g(c.analytics && c.marketing),
  });
}

/** Al retirar un permiso, borra las cookies que ya hubiera de esa categoría. */
function clearCookies(c: Consent) {
  const ads = (n: string) => n.startsWith("_gcl_") || n === "_fbp" || n === "_fbc" || n === "_ttp";
  const analytics = (n: string) => n === "_ga" || n.startsWith("_ga_");
  const names = document.cookie
    .split("; ")
    .map((x) => x.split("=")[0])
    .filter((n) => (!c.analytics && analytics(n)) || (!(c.analytics && c.marketing) && ads(n)));
  const host = location.hostname;
  const domains = ["", `; domain=${host}`, `; domain=.${host.split(".").slice(-2).join(".")}`];
  for (const n of names) for (const d of domains) document.cookie = `${n}=; max-age=0; path=/${d}`;
  if (!c.analytics) {
    try {
      sessionStorage.removeItem(UTM_STORAGE_KEY);
    } catch {}
  }
}
