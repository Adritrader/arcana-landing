import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { htmlLang, locales } from "@/i18n/config";

export const dynamic = "force-static";

/**
 * Sitemap de la landing con alternates hreflang.
 * Si las páginas de cartas ya generan su propio `sitemap.xml` en `scripts/build-seo.ts`,
 * renombrar este a `sitemap-landing.xml` y referenciarlo desde un sitemap índice.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [htmlLang[l], `${site.url}/${l}/`]));
  return locales.map((l) => ({
    url: `${site.url}/${l}/`,
    changeFrequency: "weekly",
    priority: l === "es" ? 1 : 0.9,
    alternates: { languages },
  }));
}
