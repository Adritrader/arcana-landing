"use client";

import { readConsent } from "./consent";

/**
 * Eventos de la landing al `dataLayer` de Google Tag Manager, con la misma forma que los de la app
 * (`site: 'landing'` en vez de `'app'`), y a PostHog si hay clave. GTM los reenvía a GA4 según su
 * configuración (README, «Analítica»).
 *
 * Eventos:
 *  cta_click (`location`, `label`) · plan_select (`plan`, `location`) · lang_switch (`from`, `to`)
 *  faq_open (`faq_id`) · card_page_view (`card`)
 *  y, fuera del contrato con la app: newsletter_signup · contact_mailto · billing_toggle · demo_reveal
 */

type Props = Record<string, string | number | boolean | undefined>;

type PostHogLike = { capture: (e: string, p?: Props) => unknown };

declare global {
  interface Window {
    __mistiquePH?: PostHogLike;
  }
}

/** Eventos guardados (solo en memoria) hasta que PostHog cargue, si se acepta la analítica. */
const queue: [string, Props][] = [];
const MAX_QUEUE = 50;

/** El modelo de datos de GTM: lo que expone a las funciones que se meten en el `dataLayer`. */
type GtmModel = { reset(): void };

export function track(event: string, props: Props = {}) {
  if (typeof window === "undefined") return;
  if (process.env.NODE_ENV !== "production") console.debug("[analytics]", event, props);

  const ph = window.__mistiquePH;
  if (ph) ph.capture(event, props);
  else if (queue.length < MAX_QUEUE) queue.push([event, props]);

  const dl = window.dataLayer;
  // Sin permiso, nada: GTM no está cargado, o se retiró el permiso después de cargarlo.
  if (!window.__mistiqueGtm || !dl || !readConsent()?.analytics) return;
  // Vaciar el modelo de datos de GTM: un evento no hereda los parámetros del anterior.
  dl.push(function (this: GtmModel) {
    this.reset();
  });
  dl.push({ event, site: "landing", lang: document.documentElement.lang || undefined, page_path: location.pathname, ...props });
}

/** Se llama al terminar de cargar PostHog para vaciar los eventos previos. */
export function flushQueue(ph: PostHogLike) {
  window.__mistiquePH = ph;
  while (queue.length) {
    const [e, p] = queue.shift()!;
    ph.capture(e, p);
  }
}
