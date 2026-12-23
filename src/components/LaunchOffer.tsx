"use client";

import { useEffect, useId, useRef, useState } from "react";
import { appUrl, launchOffer, type AppFrom } from "@/config/site";
import { TRIAL_DAYS } from "@/config/pricing";
import { fill, type Dictionary } from "@/i18n";
import { track } from "@/lib/analytics";
import { CHANGE_EVENT, readConsent } from "@/lib/consent";

/** Ya salió en esta visita (almacenamiento de sesión, política de cookies: imprescindible). */
export const OFFER_SEEN_KEY = "mistique_offer";
/** Tiempo en la página antes de enseñarla; si aún no se ha decidido sobre las cookies, desde que se decide. */
const DELAY_MS = 12_000;
const AFTER_CONSENT_MS = 6_000;
/** O antes, si se baja hasta aquí (parte de la página). */
const SCROLL = 0.45;
/**
 * En el móvil, fuera de la portada (blog y cartas, por donde entra la gente desde Google), una barra abajo en vez
 * de la ventana: Google desaconseja en el móvil las ventanas que tapan el contenido mientras se lee.
 */
const BAR_MEDIA = "(max-width: 639px)";

function active(): boolean {
  if (!launchOffer.enabled) return false;
  if (!launchOffer.until) return true;
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());
  return today <= launchOffer.until;
}

/**
 * Oferta de inauguración: la prueba gratis de Mistique+ (plan anual), una vez por visita, cuando ya se ha
 * contestado al banner de cookies y la persona lleva un rato en la página o ha bajado.
 * - **Ventana** (`format: modal`): en la portada y en pantallas anchas. Se cierra con «Ahora no», la ✕, Escape o
 *   pulsando fuera.
 * - **Barra abajo** (`format: bar`): en el móvil, en el blog y las cartas. No tapa la lectura ni se lleva el foco;
 *   se cierra con la ✕.
 * El botón lleva a la app con `paywall=annual` (`plan_select` con `location: offer`); además se miden
 * `offer_view` y `offer_dismiss`, con `format`.
 */
export function LaunchOffer({ t, from, price }: { t: Dictionary["offer"]; from: AppFrom; price: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [bar, setBar] = useState(false);
  const chosen = useRef(false);
  const titleId = useId();

  useEffect(() => {
    if (!active()) return;
    try {
      if (sessionStorage.getItem(OFFER_SEEN_KEY)) return;
    } catch {
      return;
    }
    let done = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const show = () => {
      // Nunca encima del banner de cookies ni de otra ventana.
      if (done || !readConsent() || document.querySelector("dialog[open]")) return;
      done = true;
      try {
        sessionStorage.setItem(OFFER_SEEN_KEY, "1");
      } catch {}
      setBar(from.page !== "home" && window.matchMedia(BAR_MEDIA).matches);
      setOpen(true);
    };
    const arm = (ms: number) => {
      clearTimeout(timer);
      timer = setTimeout(show, ms);
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= SCROLL) show();
    };
    const onConsent = () => arm(AFTER_CONSENT_MS);
    if (readConsent()) arm(DELAY_MS);
    window.addEventListener(CHANGE_EVENT, onConsent);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener(CHANGE_EVENT, onConsent);
      window.removeEventListener("scroll", onScroll);
    };
  }, [from.page]);

  const format = bar ? "bar" : "modal";

  useEffect(() => {
    if (!open) return;
    if (!bar) {
      ref.current?.showModal();
      // El foco entra en la ventana (no en la ✕, que si no aparece con su anillo de foco).
      inner.current?.focus();
    }
    track("offer_view", { offer: "launch_trial", format });
  }, [open, bar, format]);

  if (!open) return null;

  const close = () => ref.current?.close();
  const cta = (
    <a
      className={`btn btn--gold ${bar ? "offer-bar__cta" : "offer__cta"}`}
      href={appUrl("offer", from, { paywall: "annual" })}
      data-cta="offer"
      data-plan="annual"
      onClick={() => {
        chosen.current = true;
      }}
    >
      {fill(t.cta, { days: TRIAL_DAYS })}
    </a>
  );

  if (bar) {
    return (
      <aside className="offer-bar" aria-labelledby={titleId}>
        <button
          type="button"
          className="icon-btn offer-bar__close"
          aria-label={t.close}
          onClick={() => {
            track("offer_dismiss", { offer: "launch_trial", format });
            setOpen(false);
          }}
        >
          ✕
        </button>
        <p className="offer-bar__title" id={titleId}>
          {fill(t.title, { days: TRIAL_DAYS })}
        </p>
        {cta}
        <p className="offer-bar__terms">{fill(t.terms, { price })}</p>
      </aside>
    );
  }

  return (
    <dialog
      ref={ref}
      className="offer"
      aria-labelledby={titleId}
      onClose={() => {
        if (!chosen.current) track("offer_dismiss", { offer: "launch_trial", format });
        setOpen(false);
      }}
      onClick={(e) => e.target === ref.current && close()}
    >
      <div className="offer__inner" ref={inner} tabIndex={-1}>
        <button type="button" className="icon-btn offer__close" onClick={close} aria-label={t.close}>
          ✕
        </button>
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 className="offer__title" id={titleId}>
          {fill(t.title, { days: TRIAL_DAYS })}
        </h2>
        <p className="offer__text">{t.text}</p>
        {cta}
        <button type="button" className="offer__later" onClick={close}>
          {t.later}
        </button>
        <p className="micro offer__terms">{fill(t.terms, { price })}</p>
      </div>
    </dialog>
  );
}
