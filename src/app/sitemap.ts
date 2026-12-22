import type { MetadataRoute } from "next";
import { legalUpdated, site } from "@/config/site";
import { blogLocales, blogUrl, postLanguages, posts, postsFor } from "@/content/blog";
import { meaningLanguages, meaningsOf, meaningsPath } from "@/content/meanings";
import { hreflangs, locales, type Locale } from "@/i18n/config";
import { isLegal, pageKeys, pageUrl } from "@/i18n/pages";

export const dynamic = "force-static";

/**
 * Sitemap de la web (la raíz, la portada, los significados de las cartas, el blog y las páginas secundarias) con
 * los mismos hreflang que el HTML de cada página, `x-default` incluido.
 * `lastModified` solo donde la fecha es real (textos legales, artículos y cartas): Google la ignora si no es fiable.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  /** `{ idioma: ruta }` → `{ código hreflang: URL absoluta }`, con el `x-default` que lleva el HTML. */
  const languagesOf = (paths: Partial<Record<Locale, string>>, xDefault: string) => ({
    ...Object.fromEntries(Object.entries(hreflangs(paths)).map(([code, u]) => [code, `${site.url}${u}`])),
    "x-default": `${site.url}${xDefault}`,
  });
  const byLocale = (path: (l: Locale) => string) => Object.fromEntries(locales.map((l) => [l, path(l)])) as Record<Locale, string>;

  // La raíz `/` es el `x-default` de la portada (selector de idioma) y su propia canonical.
  const homeLanguages = languagesOf(byLocale((l) => `/${l}/`), "/");
  const root = { url: `${site.url}/`, changeFrequency: "monthly" as const, priority: 0.5, alternates: { languages: homeLanguages } };
  const pages = locales.map((l) => ({
    url: `${site.url}/${l}/`,
    changeFrequency: "weekly" as const,
    priority: l === "es" ? 1 : 0.9,
    alternates: { languages: homeLanguages },
  }));

  const sub = pageKeys.flatMap((key) => {
    const languages = languagesOf(byLocale((l) => pageUrl(key, l)), pageUrl(key, "es"));
    return locales.map((l) => ({
      url: `${site.url}${pageUrl(key, l)}`,
      changeFrequency: "monthly" as const,
      priority: key === "newsletter" || key === "contact" ? 0.5 : 0.3,
      ...(isLegal(key) ? { lastModified: legalUpdated } : {}),
      alternates: { languages },
    }));
  });

  const blogLanguages = languagesOf(
    Object.fromEntries(blogLocales.map((l) => [l, blogUrl(l)])),
    blogUrl(blogLocales.includes("es") ? "es" : blogLocales[0]),
  );
  const blog = blogLocales.map((l) => ({
    url: `${site.url}${blogUrl(l)}`,
    lastModified: postsFor(l).map((p) => p.updated).sort().at(-1),
    changeFrequency: "weekly" as const,
    priority: 0.8,
    alternates: { languages: blogLanguages },
  }));
  const articles = posts.map((p) => {
    const own = postLanguages(p);
    return {
      url: `${site.url}${own[p.lang]}`,
      lastModified: p.updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: { languages: languagesOf(own, own.es ?? own[p.lang]!) },
    };
  });

  const hubLanguages = languagesOf(byLocale(meaningsPath), meaningsPath("es"));
  const meanings = locales.flatMap((l) => [
    {
      url: `${site.url}${meaningsPath(l)}`,
      lastModified: meaningsOf(l).updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: { languages: hubLanguages },
    },
    ...meaningsOf(l).cards.map((c) => {
      const own = meaningLanguages(c.id);
      return {
        url: `${site.url}${own[l]}`,
        lastModified: meaningsOf(l).updated,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: { languages: languagesOf(own, own.es) },
      };
    }),
  ]);
  return [root, ...pages, ...meanings, ...blog, ...articles, ...sub];
}
