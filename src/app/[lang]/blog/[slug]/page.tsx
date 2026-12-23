import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ogImage, site } from "@/config/site";
import { blogUrl, getPost, hasBlog, POST_IMAGE_SIZE, postImage, postLanguages, posts, postUrl, type Post } from "@/content/blog";
import { cardImage } from "@/content/cards";
import { getDictionary } from "@/i18n";
import { hreflangs, htmlLang, isLocale, locales, ogLocale } from "@/i18n/config";
import { ORG_ID, orgNode, toJsonLd } from "@/lib/jsonld";
import { getPrices } from "@/config/pricing";
import { Analytics } from "@/components/Analytics";
import { LaunchOffer } from "@/components/LaunchOffer";
import { BlogPost } from "@/components/Blog";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Starfield } from "@/components/Starfield";
import type { LangPaths } from "@/components/LangMenu";

/** Artículo del blog: `/es/blog/<slug>/`. */
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ lang: p.lang, slug: p.slug }));
}

type Props = { params: Promise<{ lang: string; slug: string }> };

async function resolve(params: Props["params"]) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return null;
  return getPost(lang, slug) ?? null;
}

/**
 * Imagen grande del artículo (`npm run og`), si ya está generada. Si no, la página no se queda sin vista previa:
 * usa la de la portada de su idioma. Se comprueba al compilar (export estático).
 */
function imageOf(post: Post) {
  const url = postImage(post);
  if (!existsSync(path.join(process.cwd(), "public", url))) return null;
  return { url, ...POST_IMAGE_SIZE, type: "image/jpeg", alt: post.title };
}

/** El nombre de la marca va en el `<title>` solo si cabe en ~60 caracteres. */
const titleOf = (p: Post) => (p.metaTitle.length + site.name.length + 3 <= 60 ? `${p.metaTitle} — ${site.name}` : p.metaTitle);

/** En el selector de idioma: el mismo artículo si está traducido; si no, el blog o la portada de ese idioma. */
function langPaths(p: Post): LangPaths {
  const own = postLanguages(p);
  return Object.fromEntries(locales.map((l) => [l, own[l] ?? (hasBlog(l) ? blogUrl(l) : `/${l}/`)])) as LangPaths;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await resolve(params);
  if (!post) return {};
  const lang = post.lang;
  const own = postLanguages(post);
  const languages = hreflangs(own);
  languages["x-default"] = own.es ?? postUrl(lang, post.slug);
  const title = titleOf(post);
  const image = imageOf(post) ?? ogImage(lang, getDictionary(lang).meta.ogAlt);
  return {
    title,
    description: post.description,
    alternates: { canonical: postUrl(lang, post.slug), languages },
    openGraph: {
      type: "article",
      url: postUrl(lang, post.slug),
      siteName: site.name,
      title,
      description: post.description,
      locale: ogLocale[lang],
      publishedTime: post.published,
      modifiedTime: post.updated,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description: post.description, images: [image] },
  };
}

function jsonLd(post: Post) {
  const t = getDictionary(post.lang);
  const url = `${site.url}${postUrl(post.lang, post.slug)}`;
  const cover = cardImage(post.cover);
  const big = imageOf(post);
  // La imagen grande (16:9, 1.200 px) primero: es la que Google puede usar en Discover y en los resultados.
  const images = [big && `${site.url}${big.url}`, cover && `${site.url}${cover}`].filter(Boolean);
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    inLanguage: htmlLang[post.lang],
    datePublished: post.published,
    dateModified: post.updated,
    keywords: post.keywords.join(", "),
    ...(images.length ? { image: images } : {}),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": `${site.url}${blogUrl(post.lang)}#blog` },
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.pages.home, item: `${site.url}/${post.lang}/` },
      { "@type": "ListItem", position: 2, name: t.blog.title, item: `${site.url}${blogUrl(post.lang)}` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };
  return toJsonLd([orgNode(), article, crumbs]);
}

export default async function PostPage({ params }: Props) {
  const post = await resolve(params);
  if (!post) notFound();
  const t = getDictionary(post.lang);
  const paths = langPaths(post);
  return (
    <>
      <a className="skip" href="#main">{t.a11y.skip}</a>
      <Starfield />
      <Header lang={post.lang} t={t} alternates={paths} from={{ lang: post.lang, page: "blog", term: post.slug }} />
      <main id="main" className="container page">
        <BlogPost post={post} t={t} />
      </main>
      <Footer lang={post.lang} t={t} alternates={paths} />
      <Analytics lang={post.lang} />
      <LaunchOffer t={t.offer} from={{ lang: post.lang, page: "blog", term: post.slug }} price={getPrices(post.lang).annual} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(post) }} />
    </>
  );
}
