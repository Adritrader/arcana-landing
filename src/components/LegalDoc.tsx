import { legalUpdated, owner, site } from "@/config/site";
import type { Block, LegalDoc as Doc } from "@/content/legal";
import { fill, type Dictionary } from "@/i18n";
import { htmlLang, type Locale } from "@/i18n/config";
import { pageUrl, type LegalKey } from "@/i18n/pages";
import { CookieSettingsButton } from "./CookieBanner";
import { Rich } from "./Rich";

const related: LegalKey[] = ["terms", "privacy", "cookies", "legal"];

function Owner({ t }: { t: Dictionary["pages"]["owner"] }) {
  const host = new URL(site.url).host;
  const rows: [string, React.ReactNode][] = [
    [t.name, owner.name],
    [t.taxId, owner.taxId],
    [t.address, owner.address],
    [t.registry, owner.registry],
    [t.email, <a key="e" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>],
    [t.site, <a key="s" href={site.url}>{host}</a>],
  ];
  return (
    <dl className="owner">
      {rows
        .filter(([, v]) => v)
        .map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
    </dl>
  );
}

function BlockView({ block, lang, t, code = false }: { block: Block; lang: Locale; t: Dictionary; code?: boolean }) {
  if (typeof block === "string") return <p><Rich text={block} lang={lang} /></p>;
  if ("list" in block)
    return (
      <ul className="legal__list">
        {block.list.map((item, i) => (
          <li key={i}><Rich text={item} lang={lang} /></li>
        ))}
      </ul>
    );
  if ("note" in block)
    return (
      <ul className="legal__note">
        {block.note.map((item, i) => (
          <li key={i}><Rich text={item} lang={lang} /></li>
        ))}
      </ul>
    );
  if ("table" in block) {
    const [head, ...rows] = block.table;
    return (
      <div className="legal__table">
        <table>
          <thead>
            <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => (
                  <td key={j} data-label={head[j]}>
                    {code && j === 0 ? <code>{c}</code> : <Rich text={c} lang={lang} />}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if ("owner" in block) return <Owner t={t.pages.owner} />;
  return <CookieSettingsButton label={t.pages.cookieButton} className="btn btn--ghost btn--sm legal__cookie-btn" />;
}

/** Página legal: cabecera, índice lateral fijo en escritorio, secciones y enlaces a los demás textos. */
export function LegalDoc({ doc, page, lang, t }: { doc: Doc; page: LegalKey; lang: Locale; t: Dictionary }) {
  const date = new Intl.DateTimeFormat(htmlLang[lang], { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${legalUpdated}T12:00:00Z`));
  // En la política de cookies, la primera columna de las tablas es el nombre técnico.
  const code = page === "cookies";
  return (
    <article className="legal">
      <header className="page-hero">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href={`/${lang}/`}>{t.pages.home}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{doc.title}</span>
        </nav>
        <h1 className="display display--sm page-hero__title">{doc.title}</h1>
        <p className="page-hero__meta">{fill(t.pages.updated, { date })}</p>
      </header>

      <div className="legal__layout">
        <aside className="legal__toc">
          <p className="legal__toc-title">{t.pages.toc}</p>
          <ol>
            {doc.sections.map((s, i) => (
              <li key={s.h}>
                <a href={`#s${i + 1}`}>{s.h}</a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="legal__body">
          <div className="legal__intro">
            {doc.intro.map((b, i) => (
              <BlockView key={i} block={b} lang={lang} t={t} />
            ))}
          </div>
          {doc.sections.map((s, i) => (
            <section key={s.h} id={`s${i + 1}`} className="legal__section">
              <h2 className="legal__h">
                <span className="legal__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                {s.h}
              </h2>
              {s.blocks.map((b, j) => (
                <BlockView key={j} block={b} lang={lang} t={t} code={code} />
              ))}
            </section>
          ))}

          <nav className="legal__related" aria-label={t.pages.related}>
            <p className="eyebrow">{t.pages.related}</p>
            <ul>
              {related
                .filter((k) => k !== page)
                .map((k) => (
                  <li key={k}>
                    <a href={pageUrl(k, lang)}>{t.footer[k]}</a>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </div>
    </article>
  );
}
