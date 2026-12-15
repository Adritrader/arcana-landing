import { site } from "@/config/site";
import type { Dictionary } from "@/i18n";
import { htmlLang, type Locale } from "@/i18n/config";
import { pageUrl, type ToolPageKey } from "@/i18n/pages";
import { tarotData } from "@/tarot/data";
import { ToolCards } from "./FreeTools";
import { TarotTool } from "./TarotTool";

/** Página de una tirada gratis: cabecera, la tirada, cómo funciona y enlaces a las demás. */
export function ToolPage({ tool, lang, t }: { tool: ToolPageKey; lang: Locale; t: Dictionary }) {
  const item = t.tools.items[tool];
  const url = `${site.url}${pageUrl(tool, lang)}`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: item.title,
      description: item.meta,
      inLanguage: htmlLang[lang],
      isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.pages.home, item: `${site.url}/${lang}/` },
        { "@type": "ListItem", position: 2, name: item.name, item: url },
      ],
    },
  ];

  return (
    <div className="subpage">
      <header className="page-hero page-hero--center">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href={`/${lang}/`}>{t.pages.home}</a>
          <span aria-hidden="true">/</span>
          <a href={`/${lang}/#gratis`}>{t.tools.eyebrow}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{item.name}</span>
        </nav>
        <p className="eyebrow">{t.tools.eyebrow}</p>
        <h1 className="display display--sm page-hero__title">{item.title}</h1>
        <p className="lead">{item.lead}</p>
      </header>

      <TarotTool tool={tool} lang={lang} data={tarotData(lang)} t={t.tools} plusHref={`/${lang}/#plus`} />

      <section className="tool-info" aria-label={t.tools.howTitle}>
        <div className="tool-info__box">
          <h2 className="h3">{t.tools.howTitle}</h2>
          <ol>
            {t.tools.how.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div className="tool-info__box">
          <h2 className="h3">{t.tools.methodTitle}</h2>
          <p>{t.tools.method}</p>
          <p className="tool-info__deck">{t.tools.deck}</p>
        </div>
      </section>

      <nav className="tool-more" aria-label={t.tools.more}>
        <h2 className="h3">{t.tools.more}</h2>
        <ToolCards lang={lang} t={t} exclude={tool} />
      </nav>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </div>
  );
}
