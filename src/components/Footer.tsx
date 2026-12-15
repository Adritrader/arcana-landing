import { meaningsUrl, site } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { pageUrl, toolPageKeys } from "@/i18n/pages";
import { CookieSettingsButton } from "./CookieBanner";
import { LangMenu, type LangPaths } from "./LangMenu";
import { Brand } from "./Logo";

export function Footer({ lang, t, alternates }: { lang: Locale; t: Dictionary; alternates?: LangPaths }) {
  const f = t.footer;
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Brand href={`/${lang}/`} size={36} />
          <p className="footer__disclaimer">{f.disclaimer}</p>
        </div>
        <nav aria-label={t.tools.eyebrow}>
          <p className="footer__title">{t.tools.eyebrow}</p>
          <ul className="footer__links">
            {toolPageKeys.map((k) => (
              <li key={k}>
                <a href={pageUrl(k, lang)}>{t.tools.items[k].name}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={f.product}>
          <p className="footer__title">{f.product}</p>
          <ul className="footer__links">
            <li><a href={meaningsUrl(lang)}>{f.meanings}</a></li>
            <li><a href={pageUrl("newsletter", lang)}>{f.newsletter}</a></li>
            <li><a href={pageUrl("contact", lang)}>{f.contact}</a></li>
          </ul>
        </nav>
        <nav aria-label={f.legalTitle}>
          <p className="footer__title">{f.legalTitle}</p>
          <ul className="footer__links">
            <li><a href={pageUrl("terms", lang)}>{f.terms}</a></li>
            <li><a href={pageUrl("privacy", lang)}>{f.privacy}</a></li>
            <li><a href={pageUrl("cookies", lang)}>{f.cookies}</a></li>
            <li><a href={pageUrl("legal", lang)}>{f.legal}</a></li>
            <li><CookieSettingsButton label={f.cookieSettings} className="footer__btn" /></li>
          </ul>
        </nav>
        <div>
          <p className="footer__title">{t.a11y.language}</p>
          <LangMenu current={lang} label={t.a11y.language} variant="list" paths={alternates} />
        </div>
      </div>
      <div className="container footer__bottom">
        <p>© {year} {site.company}</p>
        <p>
          <span>{f.creditsLabel}:</span> {f.credits}
        </p>
      </div>
    </footer>
  );
}
