import { locales, type Locale } from "@/i18n/config";
import { CARDS, cardById, reversedYesNo } from "../cards";
import type { Post, PostBlock } from "./types";
import esArcanos from "./es/arcanos-mayores-significado";
import esArcanosMenores from "./es/arcanos-menores";
import esCartaDelDia from "./es/carta-del-dia-tarot";
import esInvertidas from "./es/cartas-invertidas-tarot";
import esPreguntas from "./es/preguntas-al-tarot";
import esPrincipiantes from "./es/tarot-para-principiantes";
import esSiONo from "./es/tarot-si-o-no";
import esTresCartas from "./es/tirada-tres-cartas";

export type { Post, PostBlock, PostSection } from "./types";

/**
 * Artículos del blog. Para añadir uno: crea `content/blog/<idioma>/<slug>.ts` y súmalo aquí.
 * El orden de la lista es el del índice (a igual fecha). Ver `docs/ESTRATEGIA-SEO.md`.
 */
export const posts: Post[] = [esPrincipiantes, esArcanosMenores, esInvertidas, esPreguntas, esCartaDelDia, esArcanos, esTresCartas, esSiONo];

export const postsFor = (lang: Locale) =>
  posts.filter((p) => p.lang === lang).sort((a, b) => b.published.localeCompare(a.published));

export const getPost = (lang: Locale, slug: string) => posts.find((p) => p.lang === lang && p.slug === slug);

/** Solo los idiomas con artículos tienen blog (índice, enlace en el menú y entradas en el sitemap). */
export const hasBlog = (lang: Locale) => posts.some((p) => p.lang === lang);
export const blogLocales = locales.filter(hasBlog);

export const blogUrl = (lang: Locale) => `/${lang}/blog/`;
export const postUrl = (lang: Locale, slug: string) => `/${lang}/blog/${slug}/`;

/** URL del mismo artículo en cada idioma en que existe (él incluido). */
export function postLanguages(p: Post): Partial<Record<Locale, string>> {
  const out: Partial<Record<Locale, string>> = { [p.lang]: postUrl(p.lang, p.slug) };
  for (const [l, slug] of Object.entries(p.translations ?? {}) as [Locale, string][]) {
    if (getPost(l, slug)) out[l] = postUrl(l, slug);
  }
  return out;
}

function blockText(b: PostBlock, lang: Locale): string[] {
  if (typeof b === "string") return [b];
  if ("h3" in b) return [b.h3];
  if ("list" in b) return b.list;
  if ("steps" in b) return b.steps;
  if ("note" in b) return b.note;
  if ("table" in b) return b.table.flat();
  if ("cta" in b) return [b.cta.title, b.cta.text];
  if ("cards" in b) return b.cards.flatMap(([id, t]) => [cardById(id).text[lang].name, ...cardById(id).text[lang].up, ...cardById(id).text[lang].rev, t]);
  const group = CARDS.filter((c) => (b.yesNo === "majors" ? c.major : c.suit === b.yesNo));
  return group.flatMap((c) => [c.text[lang].name, c.yesNo, reversedYesNo(c.yesNo)]);
}

/** Minutos de lectura (~200 palabras por minuto). */
export function readingMinutes(p: Post): number {
  const parts = [p.title, ...p.intro.flatMap((b) => blockText(b, p.lang)), ...p.sections.flatMap((s) => [s.h, ...s.blocks.flatMap((b) => blockText(b, p.lang))])];
  const words = parts.join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
