"use client";

import { site } from "@/config/site";

/**
 * Consentimiento de cookies (Consent Mode v2 de Google).
 *
 * La elección se guarda en la cookie `mistique_consent` (12 meses). En producción se pone en el
 * dominio raíz (`.mistiquetarot.com`) para que la app web pueda leerla y no vuelva a preguntar.
 * El script de `<head>` (`components/GoogleTagManager.tsx`) la lee antes de cargar GTM; este
 * módulo la escribe y avisa a Google cuando cambia.
 */
export const CONSENT_COOKIE = "mistique_consent";
/** Subir este número vuelve a preguntar a todo el mundo (p. ej. si se añaden cookies nuevas). */
const VERSION = 1;
const MAX_AGE = 60 * 60 * 24 * 365;
/** Evento de ventana que abre el panel de cookies desde cualquier botón. */
export const OPEN_EVENT = "mistique:cookies";
/** Evento de ventana al guardar una elección (`detail`: `Consent`), para la analítica que no va por GTM. */
export const CHANGE_EVENT = "mistique:consent";

export type Consent = { analytics: boolean; marketing: boolean };

type Stored = { v: number; a: boolean; m: boolean; t: number };

export function readConsent(): Consent | null {
  try {
    const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`));
    if (!m) return null;
    const s = JSON.parse(decodeURIComponent(m[1])) as Stored;
    if (s.v !== VERSION) return null;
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
  const value: Stored = { v: VERSION, a: c.analytics, m: c.marketing, t: Date.now() };
  const secure = location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(value))}; max-age=${MAX_AGE}; path=/; samesite=lax${cookieDomain()}${secure}`;
  applyConsent(c);
  if (!c.analytics) clearAnalyticsCookies();
  window.dispatchEvent(new CustomEvent<Consent>(CHANGE_EVENT, { detail: c }));
}

/** Comunica la elección a Google (Consent Mode) y deja un evento en el dataLayer para GTM. */
export function applyConsent(c: Consent) {
  const g = (b: boolean) => (b ? "granted" : "denied");
  window.gtag?.("consent", "update", {
    analytics_storage: g(c.analytics),
    ad_storage: g(c.marketing),
    ad_user_data: g(c.marketing),
    ad_personalization: g(c.marketing),
  });
  window.dataLayer?.push({ event: "consent_update", consent_analytics: c.analytics, consent_marketing: c.marketing });
}

/** Al retirar el consentimiento, borra las cookies de Google Analytics que ya hubiera. */
function clearAnalyticsCookies() {
  const names = document.cookie.split("; ").map((c) => c.split("=")[0]).filter((n) => n === "_ga" || n.startsWith("_ga_"));
  const host = location.hostname;
  const domains = ["", `; domain=${host}`, `; domain=.${host.split(".").slice(-2).join(".")}`];
  for (const n of names) for (const d of domains) document.cookie = `${n}=; max-age=0; path=/${d}`;
}
