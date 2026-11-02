import { paths, site } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { LangMenu } from "./LangMenu";
import { Logo } from "./Logo";

export function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  const f = t.footer;
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href={`/${lang}/`} className="brand">
            <Logo />
            <span>Arcana</span>
          </a>
          <p className="footer__disclaimer">{f.disclaimer}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="footer__links">
            <li><a href={paths.meanings(lang)}>{f.meanings}</a></li>
            <li><a href={paths.terms(lang)}>{f.terms}</a></li>
            <li><a href={paths.privacy(lang)}>{f.privacy}</a></li>
            <li><a href={`mailto:${site.contactEmail}`}>{f.contact}</a></li>
          </ul>
        </nav>
        <LangMenu current={lang} label={t.a11y.language} variant="list" />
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
