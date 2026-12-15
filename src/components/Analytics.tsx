"use client";

import { useEffect } from "react";
import type { PostHog } from "posthog-js";
import { flushQueue, getUtm, track } from "@/lib/analytics";
import { CHANGE_EVENT, readConsent, type Consent } from "@/lib/consent";
import { detectPlatform } from "@/lib/platform";

const PH_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const PH_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com";

/**
 * - Carga PostHog solo si hay clave **y** se ha aceptado la analítica en el banner (la política de cookies
 *   lo cuenta como analítica). Persistencia en memoria, sin cookies. Si se retira el consentimiento, deja de medir.
 * - Google Analytics se configura dentro de Google Tag Manager (`GoogleTagManager.tsx`), con
 *   Consent Mode: los eventos de `track` llegan a GTM por el `dataLayer`.
 * - landing_view al cargar · landing_section_view al 50 % de cada `section[data-section]`
 * - landing_cta_click por delegación en cualquier `[data-cta]` (atributos `data-cta` y, en planes, `data-plan`)
 */
export function Analytics({ lang }: { lang: string }) {
  useEffect(() => {
    const platform = detectPlatform();
    const base = { lang, platform };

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
          capture_pageview: false,
          autocapture: false,
        });
        posthog.register({ surface: "landing", lang });
        ph = posthog;
        flushQueue(posthog);
      });
    };
    const onConsent = (e: Event) => {
      if ((e as CustomEvent<Consent>).detail.analytics) startPosthog();
      else ph?.opt_out_capturing();
    };
    if (readConsent()?.analytics) startPosthog();
    window.addEventListener(CHANGE_EVENT, onConsent);

    track("landing_view", { ...base, ...getUtm(), referrer: document.referrer || undefined });

    // CTA por delegación
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-cta]");
      if (!el) return;
      track("landing_cta_click", { ...base, cta: el.dataset.cta, plan: el.dataset.plan });
    };
    document.addEventListener("click", onClick);

    // Secciones vistas al 50 %
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.section!;
          if (entry.isIntersecting && !seen.has(id)) {
            seen.add(id);
            track("landing_section_view", { ...base, section: id });
            io.unobserve(entry.target);
          }
        }
      },
      // Secciones más altas que la pantalla nunca llegan al 50 %: se cuentan cuando ocupan media pantalla.
      { threshold: [0.5], rootMargin: "0px" },
    );
    const sections = document.querySelectorAll<HTMLElement>("section[data-section]");
    sections.forEach((s) => {
      if (s.offsetHeight > window.innerHeight * 1.8) {
        const tall = new IntersectionObserver(
          ([entry]) => {
            const id = s.dataset.section!;
            if (entry.isIntersecting && !seen.has(id)) {
              seen.add(id);
              track("landing_section_view", { ...base, section: id });
              tall.disconnect();
            }
          },
          { rootMargin: "-25% 0px -25% 0px" },
        );
        tall.observe(s);
      } else io.observe(s);
    });

    return () => {
      window.removeEventListener(CHANGE_EVENT, onConsent);
      document.removeEventListener("click", onClick);
      io.disconnect();
    };
  }, [lang]);

  return null;
}
