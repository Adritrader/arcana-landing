"use client";

/**
 * Eventos de la landing a PostHog (si hay clave) y al `dataLayer` de Google Tag Manager, que los
 * reenvía a GA4 u otras etiquetas según lo configurado en GTM y el consentimiento del usuario.
 *
 * Eventos (brief §6):
 *  landing_view · landing_cta_click · landing_section_view · landing_faq_open · landing_lang_change
 *  newsletter_signup · contact_mailto · tool_shuffle · tool_reading (tiradas gratis, con `tool`)
 */

type Props = Record<string, string | number | boolean | undefined>;

type PostHogLike = { capture: (e: string, p?: Props) => unknown };

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    __mistiquePH?: PostHogLike;
  }
}

/** Eventos guardados (solo en memoria) hasta que PostHog cargue, si se acepta la analítica. */
const queue: [string, Props][] = [];
const MAX_QUEUE = 50;

export function track(event: string, props: Props = {}) {
  if (typeof window === "undefined") return;
  if (process.env.NODE_ENV !== "production") console.debug("[analytics]", event, props);
  const ph = window.__mistiquePH;
  if (ph) ph.capture(event, props);
  else if (queue.length < MAX_QUEUE) queue.push([event, props]);
  window.dataLayer?.push({ event, ...props });
}

/** Se llama al terminar de cargar PostHog para vaciar los eventos previos. */
export function flushQueue(ph: PostHogLike) {
  window.__mistiquePH = ph;
  while (queue.length) {
    const [e, p] = queue.shift()!;
    ph.capture(e, p);
  }
}

export function getUtm(): Props {
  if (typeof window === "undefined") return {};
  const q = new URLSearchParams(window.location.search);
  const out: Props = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
    const v = q.get(k);
    if (v) out[k] = v;
  }
  return out;
}
