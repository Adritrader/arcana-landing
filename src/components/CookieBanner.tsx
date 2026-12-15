"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Dictionary } from "@/i18n";
import { OPEN_EVENT, readConsent, saveConsent, type Consent } from "@/lib/consent";

/**
 * Banner de cookies. Aparece mientras no haya elección guardada y se puede reabrir desde
 * «Configurar cookies» (pie y política de cookies). Rechazar está al mismo nivel que aceptar.
 */
export function CookieBanner({ t, policyHref }: { t: Dictionary["consent"]; policyHref: string }) {
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [choice, setChoice] = useState<Consent>({ analytics: false, marketing: false });
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!readConsent()) setOpen(true);
    const onOpen = () => {
      setChoice(readConsent() ?? { analytics: false, marketing: false });
      setDetails(true);
      setOpen(true);
      requestAnimationFrame(() => ref.current?.focus());
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  if (!open) return null;

  const decide = (c: Consent) => {
    saveConsent(c);
    setOpen(false);
    setDetails(false);
  };

  return (
    <div className="consent" role="dialog" aria-labelledby={titleId} aria-modal="false" tabIndex={-1} ref={ref}>
      <p className="consent__title" id={titleId}>
        <span aria-hidden="true">✦</span> {t.title}
      </p>
      <p className="consent__text">
        {t.text} <a href={policyHref}>{t.policy}</a>
      </p>

      {details && (
        <ul className="consent__list">
          <li className="consent__row">
            <span className="consent__info">
              <span className="consent__name">{t.necessary}</span>
              <span className="consent__desc">{t.necessaryText}</span>
            </span>
            <span className="consent__always">{t.always}</span>
          </li>
          {(["analytics", "marketing"] as const).map((k) => (
            <li key={k}>
              <label className="consent__row">
                <span className="consent__info">
                  <span className="consent__name">{t[k]}</span>
                  <span className="consent__desc">{k === "analytics" ? t.analyticsText : t.marketingText}</span>
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  className="switch"
                  checked={choice[k]}
                  onChange={(e) => setChoice({ ...choice, [k]: e.target.checked })}
                />
              </label>
            </li>
          ))}
        </ul>
      )}

      <div className="consent__actions">
        <button type="button" className="consent__btn" onClick={() => decide({ analytics: false, marketing: false })}>
          {t.reject}
        </button>
        <button type="button" className="consent__btn" onClick={() => decide({ analytics: true, marketing: true })}>
          {t.accept}
        </button>
        {details ? (
          <button type="button" className="consent__btn consent__btn--wide" onClick={() => decide(choice)}>
            {t.save}
          </button>
        ) : (
          <button type="button" className="consent__btn consent__btn--text" onClick={() => setDetails(true)}>
            {t.settings}
          </button>
        )}
      </div>
    </div>
  );
}

/** Botón que reabre el panel (pie de página, política de cookies). */
export function CookieSettingsButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {label}
    </button>
  );
}
