import { appUrl, meaningsUrl, type AppFrom } from "@/config/site";
import { blogUrl, hasBlog } from "@/content/blog";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { LangMenu, type LangPaths } from "./LangMenu";
import { Brand } from "./Logo";

/**
 * `alternates`: la misma página en cada idioma (por defecto, la portada).
 * `from`: qué página es, para los `utm_*` del botón de la app (por defecto, la portada).
 */
export function Header({ lang, t, alternates, from }: { lang: Locale; t: Dictionary; alternates?: LangPaths; from?: AppFrom }) {
  const home = `/${lang}/`;
  const links = [
    { href: `${home}#ritual`, label: t.nav.ritual },
    { href: `${home}#tiradas`, label: t.nav.spreads },
    { href: `${home}#barajas`, label: t.nav.decks },
    { href: `${home}#plus`, label: t.nav.plus },
    { href: meaningsUrl(lang), label: t.nav.meanings },
    ...(hasBlog(lang) ? [{ href: blogUrl(lang), label: t.blog.nav }] : []),
  ];
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <Brand href={home} />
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
          <LangMenu current={lang} label={t.a11y.language} paths={alternates} />
          <a className="btn btn--gold btn--sm" href={appUrl("nav", from ?? { lang, page: "home" })} data-cta="nav">
            {t.nav.open}
          </a>
        </div>
      </div>
    </header>
  );
}
