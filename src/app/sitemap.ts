import type { MetadataRoute } from "next";
import { legalUpdated, site } from "@/config/site";
import { blogLocales, blogUrl, postLanguages, posts, postsFor } from "@/content/blog";
import { meaningLanguages, meaningsOf, meaningsPath } from "@/content/meanings";
import { htmlLang, locales } from "@/i18n/config";
import { isLegal, pageKeys, pageUrl } from "@/i18n/pages";

export const dynamic = "force-static";

/**
 * Sitemap de la web (portada, significados de las cartas, blog y páginas secundarias) con alternates hreflang.
 * `lastModified` solo donde la fecha es real (textos legales y artículos): Google la ignora si no es fiable.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const home = Object.fromEntries(locales.map((l) => [htmlLang[l], `${site.url}/${l}/`]));
  const pages = locales.map((l) => ({
    url: `${site.url}/${l}/`,
    changeFrequency: "weekly" as const,
    priority: l === "es" ? 1 : 0.9,
    alternates: { languages: home },
  }));
  const sub = pageKeys.flatMap((key) => {
    const languages = Object.fromEntries(locales.map((l) => [htmlLang[l], `${site.url}${pageUrl(key, l)}`]));
    return locales.map((l) => ({
      url: `${site.url}${pageUrl(key, l)}`,
      changeFrequency: "monthly" as const,
      priority: key === "newsletter" || key === "contact" ? 0.5 : 0.3,
      ...(isLegal(key) ? { lastModified: legalUpdated } : {}),
      alternates: { languages },
    }));
  });
  const blogLanguages = Object.fromEntries(blogLocales.map((l) => [htmlLang[l], `${site.url}${blogUrl(l)}`]));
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
      alternates: { languages: Object.fromEntries(Object.entries(own).map(([l, u]) => [htmlLang[l as keyof typeof htmlLang], `${site.url}${u}`])) },
    };
  });
  const abs = (paths: Record<string, string>) =>
    Object.fromEntries(Object.entries(paths).map(([l, u]) => [htmlLang[l as keyof typeof htmlLang], `${site.url}${u}`]));
  const hubLanguages = abs(Object.fromEntries(locales.map((l) => [l, meaningsPath(l)])));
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
        alternates: { languages: abs(own) },
      };
    }),
  ]);
  return [...pages, ...meanings, ...blog, ...articles, ...sub];
}
