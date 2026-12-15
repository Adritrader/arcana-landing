import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ogImage, site } from "@/config/site";
import { legalContent } from "@/content/legal";
import { getDictionary } from "@/i18n";
import { htmlLang, isLocale, locales, type Locale } from "@/i18n/config";
import { isLegal, isTool, pageFromSlug, pageKeys, pageUrl, slugs, type PageKey } from "@/i18n/pages";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LegalDoc } from "@/components/LegalDoc";
import { Starfield } from "@/components/Starfield";
import { ContactPage, NewsletterPage } from "@/components/SubPages";
import { ToolPage } from "@/components/ToolPage";
import type { LangPaths } from "@/components/LangMenu";

/**
 * Páginas secundarias: tiradas gratis, términos, privacidad, cookies, aviso legal, newsletter y contacto.
 * Cada idioma tiene su propia ruta (`/es/terminos/`, `/en/terms/`…), definida en `i18n/pages.ts`.
 */
export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  const lang = params.lang as Locale;
  return pageKeys.map((key) => ({ page: slugs[key][lang] }));
}

type Props = { params: Promise<{ lang: string; page: string }> };

async function resolve(params: Props["params"]) {
  const { lang, page } = await params;
  if (!isLocale(lang)) return null;
  const key = pageFromSlug(lang, page);
  return key ? { lang, key } : null;
}

const alternatesOf = (key: PageKey) => Object.fromEntries(locales.map((l) => [l, pageUrl(key, l)])) as LangPaths;

function titleOf(key: PageKey, lang: Locale) {
  const t = getDictionary(lang);
  if (isTool(key)) return { title: t.tools.items[key].title, description: t.tools.items[key].meta };
  if (isLegal(key)) return { title: legalContent[lang][key].title, description: legalContent[lang][key].description };
  if (key === "newsletter") return { title: t.pages.newsletter.title, description: t.pages.newsletter.meta };
  return { title: t.pages.contact.title, description: t.pages.contact.meta };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  const { lang, key } = r;
  const { title, description } = titleOf(key, lang);
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [htmlLang[l], pageUrl(key, l)]));
  languages["x-default"] = pageUrl(key, "es");
  const full = `${title} — ${site.name}`;
  // `openGraph` y `twitter` sustituyen enteros a los del layout: hay que repetir la imagen.
  const image = ogImage(lang, getDictionary(lang).meta.ogAlt);
  return {
    title: full,
    description,
    alternates: { canonical: pageUrl(key, lang), languages },
    openGraph: {
      type: "website",
      url: pageUrl(key, lang),
      siteName: site.name,
      title: full,
      description,
      locale: htmlLang[lang].replace("-", "_"),
      images: [image],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}

export default async function SubPage({ params }: Props) {
  const r = await resolve(params);
  if (!r) notFound();
  const { lang, key } = r;
  const t = getDictionary(lang);
  const alternates = alternatesOf(key);

  return (
    <>
      <a className="skip" href="#main">{t.a11y.skip}</a>
      <Starfield />
      <Header lang={lang} t={t} alternates={alternates} />
      <main id="main" className="container page">
        {isTool(key) ? (
          <ToolPage tool={key} lang={lang} t={t} />
        ) : isLegal(key) ? (
          <LegalDoc doc={legalContent[lang][key]} page={key} lang={lang} t={t} />
        ) : key === "newsletter" ? (
          <NewsletterPage lang={lang} t={t} />
        ) : (
          <ContactPage lang={lang} t={t} />
        )}
      </main>
      <Footer lang={lang} t={t} alternates={alternates} />
      <Analytics lang={lang} />
    </>
  );
}
