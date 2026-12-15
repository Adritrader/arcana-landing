"use client";

import { useId, useState } from "react";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n";
import { track } from "@/lib/analytics";

/**
 * Formulario de contacto sin servidor: prepara el email (asunto y cuerpo) y abre la app de
 * correo del usuario. Así no guardamos nada que no haga falta y la respuesta llega por email.
 */
export function ContactForm({ t }: { t: Dictionary["pages"]["contact"] }) {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(0);
  const [message, setMessage] = useState("");
  const id = useId();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[Mistique] ${t.topics[topic].subject}`;
    const body = name.trim() ? `${message.trim()}\n\n— ${name.trim()}` : message.trim();
    track("contact_mailto", { topic: t.topics[topic].subject });
    window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const [before, after] = t.note.split("{email}");
  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <p className="h3">{t.formTitle}</p>
      <div className="contact-form__row">
        <label className="field" htmlFor={`${id}-name`}>
          <span className="field__label">{t.name}</span>
          <span className="field__row">
            <input id={`${id}-name`} name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          </span>
        </label>
        <label className="field" htmlFor={`${id}-topic`}>
          <span className="field__label">{t.topic}</span>
          <span className="field__row field__row--select">
            <select id={`${id}-topic`} name="topic" value={topic} onChange={(e) => setTopic(Number(e.target.value))}>
              {t.topics.map((tp, i) => (
                <option key={tp.subject} value={i}>
                  {tp.title}
                </option>
              ))}
            </select>
          </span>
        </label>
      </div>
      <label className="field" htmlFor={`${id}-msg`}>
        <span className="field__label">{t.message}</span>
        <span className="field__row field__row--area">
          <textarea id={`${id}-msg`} name="message" rows={6} required value={message} onChange={(e) => setMessage(e.target.value)} />
        </span>
      </label>
      <button className="btn btn--gold btn--lg" type="submit">
        {t.submit}
      </button>
      <p className="nl-form__note">
        {before}
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
        {after}
      </p>
    </form>
  );
}
