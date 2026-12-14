"use client";

import { useEffect, useRef } from "react";
import { locales, localeNames, htmlLang, type Locale } from "@/i18n/config";
import { track } from "@/lib/analytics";
import { Icon } from "./Icon";

/**
 * Selector de idioma con enlaces reales (rastreables y funcionales sin JS).
 * Guarda la elección para que la raíz `/` no vuelva a redirigir por idioma del navegador.
 */
export function LangMenu({ current, label, variant = "menu" }: { current: Locale; label: string; variant?: "menu" | "list" }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (!el.open) return;
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !el.contains(e.target as Node)) el.open = false;
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  const onPick = (to: Locale) => {
    try {
      localStorage.setItem("mistique_lang", to);
    } catch {}
    track("landing_lang_change", { from: current, to });
  };

  const items = locales.map((l) => (
    <li key={l}>
      <a
        href={`/${l}/`}
        hrefLang={htmlLang[l]}
        lang={htmlLang[l]}
        aria-current={l === current ? "page" : undefined}
        onClick={() => onPick(l)}
      >
        {localeNames[l]}
      </a>
    </li>
  ));

  if (variant === "list") {
    return (
      <nav aria-label={label}>
        <ul className="lang-list">{items}</ul>
      </nav>
    );
  }

  return (
    <details className="lang" ref={ref}>
      <summary aria-label={label}>
        <Icon name="globe" size={18} />
        <span>{current.toUpperCase()}</span>
      </summary>
      <ul className="lang__menu">{items}</ul>
    </details>
  );
}
