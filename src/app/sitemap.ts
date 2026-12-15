import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { htmlLang, locales } from "@/i18n/config";
import { isTool, pageKeys, pageUrl } from "@/i18n/pages";

export const dynamic = "force-static";

/**
 * Sitemap de la landing (portada, tiradas gratis y páginas secundarias) con alternates hreflang.
 * Las páginas de significados viven en la app web, que publica su propio sitemap.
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
      changeFrequency: isTool(key) ? ("weekly" as const) : ("monthly" as const),
      priority: isTool(key) ? 0.8 : key === "newsletter" || key === "contact" ? 0.5 : 0.3,
      alternates: { languages },
    }));
  });
  return [...pages, ...sub];
}
