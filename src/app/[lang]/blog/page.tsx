import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ogImage, site } from "@/config/site";
import { blogLocales, blogUrl, hasBlog, postsFor, postUrl } from "@/content/blog";
import { getDictionary } from "@/i18n";
import { htmlLang, isLocale, locales, type Locale } from "@/i18n/config";
import { ORG_ID, orgNode, toJsonLd } from "@/lib/jsonld";
import { getPrices } from "@/config/pricing";
import { Analytics } from "@/components/Analytics";
import { LaunchOffer } from "@/components/LaunchOffer";
import { BlogIndex } from "@/components/Blog";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Starfield } from "@/components/Starfield";
import type { LangPaths } from "@/components/LangMenu";

/** Índice del blog. Solo existe en los idiomas con artículos (`content/blog`). */
export const dynamicParams = false;

export function generateStaticParams() {
  return blogLocales.map((lang) => ({ lang }));
}

type Props = { params: Promise<{ lang: string }> };

const alternates = (): LangPaths => Object.fromEntries(locales.map((l) => [l, hasBlog(l) ? blogUrl(l) : `/${l}/`])) as LangPaths;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang) || !hasBlog(lang)) return {};
  const t = getDictionary(lang).blog;
  const languages: Record<string, string> = Object.fromEntries(blogLocales.map((l) => [htmlLang[l], blogUrl(l)]));
  languages["x-default"] = blogUrl(blogLocales.includes("es") ? "es" : blogLocales[0]);
  const image = ogImage(lang, getDictionary(lang).meta.ogAlt);
  return {
    title: t.metaTitle,
    description: t.description,
    alternates: { canonical: blogUrl(lang), languages },
    openGraph: {
      type: "website",
      url: blogUrl(lang),
      siteName: site.name,
      title: t.metaTitle,
      description: t.description,
      locale: htmlLang[lang].replace("-", "_"),
      images: [image],
    },
    twitter: { card: "summary_large_image", title: t.metaTitle, description: t.description, images: [image] },
  };
}

function jsonLd(lang: Locale) {
  const t = getDictionary(lang);
  const url = `${site.url}${blogUrl(lang)}`;
  const blog = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${url}#blog`,
    name: t.blog.title,
    description: t.blog.description,
    url,
    inLanguage: htmlLang[lang],
    publisher: { "@id": ORG_ID },
    blogPost: postsFor(lang).map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${site.url}${postUrl(lang, p.slug)}`,
      datePublished: p.published,
      dateModified: p.updated,
    })),
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.pages.home, item: `${site.url}/${lang}/` },
      { "@type": "ListItem", position: 2, name: t.blog.title, item: url },
    ],
  };
  return toJsonLd([orgNode(), blog, crumbs]);
}

export default async function BlogPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang) || !hasBlog(lang)) notFound();
  const t = getDictionary(lang);
  const paths = alternates();
  return (
    <>
      <a className="skip" href="#main">{t.a11y.skip}</a>
      <Starfield />
      <Header lang={lang} t={t} alternates={paths} from={{ lang, page: "blog" }} />
      <main id="main" className="container page">
        <BlogIndex lang={lang} t={t} />
      </main>
      <Footer lang={lang} t={t} alternates={paths} />
      <Analytics lang={lang} />
      <LaunchOffer t={t.offer} from={{ lang, page: "blog" }} price={getPrices(lang).annual} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(lang) }} />
    </>
  );
}
