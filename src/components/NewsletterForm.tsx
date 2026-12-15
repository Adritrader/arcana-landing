"use client";

import { useId, useState } from "react";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { track } from "@/lib/analytics";
import { isEmail, subscribe } from "@/lib/newsletter";
import { Icon } from "./Icon";

type State = "idle" | "sending" | "done" | "error";

/** Formulario de alta. Pide consentimiento explícito (casilla sin marcar) y tiene un campo trampa para bots. */
export function NewsletterForm({ t, lang, privacyHref }: { t: Dictionary["pages"]["newsletter"]; lang: Locale; privacyHref: string }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<State>("idle");
  const [problem, setProblem] = useState<string | null>(null);
  const id = useId();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if ((form.elements.namedItem("website") as HTMLInputElement | null)?.value) return; // bot
    if (!isEmail(email)) return setProblem(t.invalid);
    if (!consent) return setProblem(t.needConsent);
    setProblem(null);
    setState("sending");
    try {
      await subscribe(email, lang);
      setState("done");
      track("newsletter_signup", { lang });
    } catch {
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div className="nl-form nl-form--done" role="status">
        <span className="nl-form__seal" aria-hidden="true">
          <Icon name="sparkle" size={26} />
        </span>
        <p className="h3">{t.done}</p>
        <p className="nl-form__note">{t.doneText}</p>
      </div>
    );
  }

  const [before, after] = t.consent.split("{privacy}");
  return (
    <form className="nl-form" onSubmit={onSubmit} noValidate>
      <label className="field" htmlFor={`${id}-email`}>
        <span className="field__label">{t.email}</span>
        <span className="field__row">
          <Icon name="mail" size={20} />
          <input
            id={`${id}-email`}
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            placeholder={t.placeholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </span>
      </label>
      {/* Trampa para bots: invisible para personas y lectores de pantalla. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <label className="check">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
        <span>
          {before}
          <a href={privacyHref}>{t.privacyLink}</a>
          {after}
        </span>
      </label>
      <button className="btn btn--gold btn--lg btn--aura nl-form__submit" type="submit" disabled={state === "sending"}>
        {state === "sending" ? t.sending : t.submit}
      </button>
      {problem && (
        <p className="form-msg form-msg--warn" role="alert">
          {problem}
        </p>
      )}
      {state === "error" && (
        <p className="form-msg form-msg--warn" role="alert">
          {t.error.split("{email}")[0]}
          <a href={`mailto:${site.contactEmail}?subject=Newsletter`}>{site.contactEmail}</a>
          {t.error.split("{email}")[1]}
        </p>
      )}
      <p className="nl-form__note">{t.note}</p>
    </form>
  );
}
