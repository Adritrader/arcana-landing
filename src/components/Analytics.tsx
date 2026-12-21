"use client";

import { useEffect } from "react";
import type { PostHog } from "posthog-js";
import { site } from "@/config/site";
import { flushQueue, track } from "@/lib/analytics";
import { CHANGE_EVENT, readConsent, UTM_STORAGE_KEY, type Consent } from "@/lib/consent";

const PH_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const PH_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com";

const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

/**
 * Los `utm_*` de la campaña con la que llegó la visita: los de esta URL o, si se ha navegado desde
 * entonces, los guardados al llegar. La primera procedencia de la visita manda, como en la app.
 * Solo se guardan (almacenamiento de sesión, política de cookies) con permiso de analítica; sin él,
 * solo valen los de la página de llegada.
 */
function campaignUtm(): Record<string, string> | null {
  try {
    const saved = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (saved) return JSON.parse(saved) as Record<string, string>;
    const q = new URLSearchParams(location.search);
    const utm = Object.fromEntries(UTM.flatMap((k) => (q.get(k) ? [[k, q.get(k)!.slice(0, 100)]] : [])));
    if (!utm.utm_source) return null;
    if (readConsent()?.analytics) sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utm));
    return utm;
  } catch {
    return null;
  }
}

/** Cambia los `utm_*` de un enlace a la app por los de la campaña (conserva `paywall`). */
function withCampaign(a: HTMLAnchorElement, utm: Record<string, string>) {
  if (!a.href.startsWith(site.webAppUrl)) return;
  const url = new URL(a.href);
  for (const k of UTM) url.searchParams.delete(k);
  for (const k of UTM) if (utm[k]) url.searchParams.set(k, utm[k]);
  if (url.href !== a.href) a.href = url.href;
}

/**
 * - PostHog: solo si hay clave **y** se ha aceptado la analítica (la política de cookies lo cuenta como
 *   analítica). Persistencia en memoria, sin cookies. Si se retira el consentimiento, deja de medir.
 * - `cta_click` / `plan_select` por delegación en cualquier `[data-cta]` (`data-cta` = `location`; en los
 *   planes, `data-plan`). El resto de eventos los lanza cada componente (`lib/analytics.ts`).
 * - `card_page_view` en la ficha de una carta (`card`: su slug). Si el permiso llega después de cargar la
 *   página, se envía entonces, igual que la vista de página de GA4.
 * - Si la visita llegó con `utm_*` de una campaña, los enlaces a la app los llevan tal cual en vez de
 *   `utm_source=landing`, para que la app atribuya la cuenta a la campaña. Se cambian justo antes de
 *   seguir el enlace (también con clic central o «abrir en otra pestaña»).
 * Las vistas de página y la profundidad de desplazamiento las mide GA4 (medición mejorada) o GTM.
 */
export function Analytics({ lang, card }: { lang: string; card?: string }) {
  useEffect(() => {
    let ph: PostHog | null = null;
    let loading = false;
    const startPosthog = () => {
      if (!PH_KEY) return;
      if (ph) return ph.opt_in_capturing();
      if (loading) return;
      loading = true;
      import("posthog-js").then(({ default: posthog }) => {
        posthog.init(PH_KEY, {
          api_host: PH_HOST,
          persistence: "memory",
          capture_pageview: true,
          autocapture: false,
        });
        posthog.register({ surface: "landing", lang });
        ph = posthog;
        flushQueue(posthog);
      });
    };

    // La ficha de una carta se cuenta una vez, en cuanto haya permiso.
    let cardSent = false;
    const sendCard = () => {
      if (!card || cardSent || !readConsent()?.analytics) return;
      cardSent = true;
      track("card_page_view", { card });
    };

    const utm = campaignUtm();
    const onConsent = (e: Event) => {
      if ((e as CustomEvent<Consent>).detail.analytics) {
        startPosthog();
        sendCard();
        // El permiso llega después de entrar: se guarda la campaña para el resto de la visita.
        try {
          if (utm && !sessionStorage.getItem(UTM_STORAGE_KEY)) sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utm));
        } catch {}
      } else ph?.opt_out_capturing();
    };
    if (readConsent()?.analytics) startPosthog();
    sendCard();
    window.addEventListener(CHANGE_EVENT, onConsent);

    const retarget = (e: Event) => {
      const a = (e.target as HTMLElement | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (a && utm) withCampaign(a, utm);
    };

    const onClick = (e: MouseEvent) => {
      retarget(e);
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-cta]");
      if (!el) return;
      const location = el.dataset.cta;
      if (el.dataset.plan) track("plan_select", { plan: el.dataset.plan, location });
      else track("cta_click", { location, label: el.textContent?.replace(/\s+/g, " ").trim().slice(0, 60) || undefined });
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerdown", retarget, true);
    document.addEventListener("focusin", retarget, true);

    return () => {
      window.removeEventListener(CHANGE_EVENT, onConsent);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerdown", retarget, true);
      document.removeEventListener("focusin", retarget, true);
    };
  }, [lang, card]);

  return null;
}
