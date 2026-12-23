import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPrices } from "@/config/pricing";
import { ogImage, site, type AppFrom } from "@/config/site";
import { MEANINGS_PUBLISHED, type Meaning, getMeaning, meaningImage, meaningLanguages, meaningPath, meaningsOf, meaningsPath, meaningsSegment } from "@/content/meanings";
import { fill, getDictionary, type Dictionary } from "@/i18n";
import { hreflangs, htmlLang, isLocale, locales, ogLocale, type Locale } from "@/i18n/config";
import { ORG_ID, WEBSITE_ID, orgNode, toJsonLd } from "@/lib/jsonld";
import { Analytics } from "./Analytics";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { LaunchOffer } from "./LaunchOffer";
import type { LangPaths } from "./LangMenu";
import { MeaningPage, MeaningsHub, meaningSummary } from "./Meanings";
import { Starfield } from "./Starfield";

/**
 * Lo común de las rutas `[lang]/tarot/` y `[lang]/tarocchi/` (el segmento cambia con el idioma, así que
 * son dos carpetas con el mismo contenido). Cada una genera solo los idiomas que usan su segmento.
 */
type Segment = "tarot" | "tarocchi";
export type HubProps = { params: Promise<{ lang: string }> };
export type CardProps = { params: Promise<{ lang: string; card: string }> };

const langsOf = (segment: Segment) => locales.filter((l) => meaningsSegment(l) === segment);

export const hubParams = (segment: Segment) => langsOf(segment).map((lang) => ({ lang }));
export const cardParams = (segment: Segment) => langsOf(segment).flatMap((lang) => meaningsOf(lang).cards.map((c) => ({ lang, card: c.slug })));

/**
 * Meta descripción de una carta: la plantilla del idioma con sus palabras clave. Si pasa de 155 caracteres
 * (Google la cortaría), se quitan palabras clave del final; siempre queda al menos una.
 */
function cardDescription(c: Meaning, t: Dictionary): string {
  for (let n = c.up.length; n > 1; n--) {
    const d = fill(t.meanings.description, { name: c.name, keys: c.up.slice(0, n).join(", ") });
    if (d.length <= 155) return d;
  }
  return fill(t.meanings.description, { name: c.name, keys: c.up[0] });
}

/** La marca va en el `<title>` solo si cabe en ~60 caracteres. */
const withBrand = (title: string) => (title.length + site.name.length + 3 <= 60 ? `${title} — ${site.name}` : title);

function languagesFor(paths: Record<Locale, string>): Record<string, string> {
  const out = hreflangs(paths);
  out["x-default"] = paths.es;
  return out;
}

/** `card`: slug de la carta, en su ficha (evento `card_page_view` y `utm_term` de los enlaces a la app). */
function Shell({ lang, paths, card, children, jsonLd }: { lang: Locale; paths: LangPaths; card?: string; children: React.ReactNode; jsonLd: string }) {
  const from: AppFrom = card ? { lang, page: "card_page", term: card } : { lang, page: "card_index" };
  const t = getDictionary(lang);
  return (
    <>
      <a className="skip" href="#main">{t.a11y.skip}</a>
      <Starfield />
      <Header lang={lang} t={t} alternates={paths} from={from} />
      <main id="main" className="container page">
        {children}
      </main>
      <Footer lang={lang} t={t} alternates={paths} />
      <Analytics lang={lang} card={card} />
      <LaunchOffer t={t.offer} from={from} price={getPrices(lang).annual} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </>
  );
}

// --- índice ---

const hubPaths = () => Object.fromEntries(locales.map((l) => [l, meaningsPath(l)])) as LangPaths;

export async function hubMetadata({ params }: HubProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  const title = withBrand(t.meanings.hubTitle);
  const description = t.meanings.hubIntro;
  const image = ogImage(lang, t.meta.ogAlt);
  return {
    title,
    description,
    alternates: { canonical: meaningsPath(lang), languages: languagesFor(hubPaths()) },
    openGraph: { type: "website", url: meaningsPath(lang), siteName: site.name, title, description, locale: ogLocale[lang], images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export async function HubRoute({ params }: HubProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const url = `${site.url}${meaningsPath(lang)}`;
  const json = toJsonLd([
    orgNode(),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      name: t.meanings.hubTitle,
      description: t.meanings.hubIntro,
      url,
      inLanguage: htmlLang[lang],
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORG_ID },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: 78,
        itemListElement: meaningsOf(lang).cards.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}${meaningPath(lang, c.slug)}`, name: c.name })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.pages.home, item: `${site.url}/${lang}/` },
        { "@type": "ListItem", position: 2, name: t.nav.meanings, item: url },
      ],
    },
  ]);
  return (
    <Shell lang={lang} paths={hubPaths()} jsonLd={json}>
      <MeaningsHub lang={lang} t={t} />
    </Shell>
  );
}

// --- cada carta ---

async function resolveCard(params: CardProps["params"]) {
  const { lang, card } = await params;
  if (!isLocale(lang)) return null;
  const c = getMeaning(lang, card);
  return c ? { lang, c } : null;
}

export async function cardMetadata({ params }: CardProps): Promise<Metadata> {
  const r = await resolveCard(params);
  if (!r) return {};
  const { lang, c } = r;
  const t = getDictionary(lang);
  const title = withBrand(`${c.name}${t.meanings.titleSuffix}`);
  const description = cardDescription(c, t);
  const image = { url: meaningImage(lang, c.id), width: 420, height: 728, type: "image/webp", alt: c.name };
  return {
    title,
    description,
    alternates: { canonical: meaningPath(lang, c.slug), languages: languagesFor(meaningLanguages(c.id)) },
    openGraph: {
      type: "article",
      url: meaningPath(lang, c.slug),
      siteName: site.name,
      title,
      description,
      locale: ogLocale[lang],
      publishedTime: MEANINGS_PUBLISHED,
      modifiedTime: meaningsOf(lang).updated,
      images: [image],
    },
    twitter: { card: "summary", title, description, images: [image] },
  };
}

export async function CardRoute({ params }: CardProps) {
  const r = await resolveCard(params);
  if (!r) notFound();
  const { lang, c } = r;
  const t = getDictionary(lang);
  const url = `${site.url}${meaningPath(lang, c.slug)}`;
  const hub = `${site.url}${meaningsPath(lang)}`;
  const json = toJsonLd([
    orgNode(),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${url}#article`,
      headline: `${c.name}${t.meanings.titleSuffix}`,
      description: cardDescription(c, t),
      abstract: meaningSummary(c, lang, t),
      about: { "@type": "Thing", name: c.name },
      url,
      mainEntityOfPage: url,
      inLanguage: htmlLang[lang],
      image: `${site.url}${meaningImage(lang, c.id)}`,
      datePublished: MEANINGS_PUBLISHED,
      dateModified: meaningsOf(lang).updated,
      keywords: [...c.up, ...c.rev].join(", "),
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      isPartOf: { "@id": `${hub}#page` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.pages.home, item: `${site.url}/${lang}/` },
        { "@type": "ListItem", position: 2, name: t.nav.meanings, item: hub },
        { "@type": "ListItem", position: 3, name: c.name, item: url },
      ],
    },
  ]);
  return (
    <Shell lang={lang} paths={meaningLanguages(c.id)} card={c.slug} jsonLd={json}>
      <MeaningPage card={c} lang={lang} t={t} />
    </Shell>
  );
}
