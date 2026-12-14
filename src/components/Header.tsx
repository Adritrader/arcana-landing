import { appUrl, paths } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { LangMenu } from "./LangMenu";
import { Brand } from "./Logo";

export function Header({ lang, t }: { lang: Locale; t: Dictionary }) {
  const links = [
    { href: "#ritual", label: t.nav.ritual },
    { href: "#tiradas", label: t.nav.spreads },
    { href: "#barajas", label: t.nav.decks },
    { href: "#plus", label: t.nav.plus },
    { href: paths.meanings(lang), label: t.nav.meanings },
  ];
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <Brand href={`/${lang}/`} />
        <nav aria-label={t.a11y.mainNav} className="topbar__nav">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="topbar__actions">
          <LangMenu current={lang} label={t.a11y.language} />
          <a className="btn btn--gold btn--sm" href={appUrl("nav")} data-cta="nav">
            {t.nav.open}
          </a>
        </div>
      </div>
    </header>
  );
}
