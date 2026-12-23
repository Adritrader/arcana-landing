import { locales, type Locale } from "@/i18n/config";
import { CARDS, cardById, reversedYesNo } from "../cards";
import type { Post, PostBlock } from "./types";
import { posts as en } from "./en";
import { posts as es } from "./es";
import { posts as fr } from "./fr";
import { posts as it } from "./it";
import { posts as pt } from "./pt";

export type { Post, PostBlock, PostSection } from "./types";

/**
 * Artículos del blog. Para añadir uno: crea `content/blog/<idioma>/<slug>.ts`, súmalo al `index.ts` de su
 * carpeta y, si es la traducción de otro, a `GUIDES`. Ver `docs/ESTRATEGIA-SEO.md`.
 */
export const posts: Post[] = [...es, ...en, ...pt, ...fr, ...it];

/**
 * Cada guía en los idiomas en que existe: une las traducciones (`hreflang`) y deja que el resto de la web enlace
 * a una guía por su clave, sin depender del slug de cada idioma.
 */
export const GUIDES = {
  daily: { es: "carta-del-dia-tarot", en: "tarot-card-of-the-day", pt: "carta-do-dia-taro", fr: "carte-du-jour-tarot", it: "carta-del-giorno-tarocchi" },
  majors: { es: "arcanos-mayores-significado", en: "major-arcana-meanings", pt: "arcanos-maiores-significado", fr: "arcanes-majeurs-signification", it: "arcani-maggiori-significato" },
  minors: { es: "arcanos-menores", en: "minor-arcana-meanings", pt: "arcanos-menores", fr: "arcanes-mineurs", it: "arcani-minori" },
  threeCards: { es: "tirada-tres-cartas", en: "three-card-tarot-spread", pt: "tiragem-tres-cartas", fr: "tirage-3-cartes", it: "stesa-tre-carte" },
  yesNo: { es: "tarot-si-o-no", en: "yes-or-no-tarot", pt: "taro-sim-ou-nao", fr: "tarot-oui-non", it: "tarocchi-si-o-no" },
  reversed: { es: "cartas-invertidas-tarot", en: "reversed-tarot-cards", pt: "cartas-invertidas-taro", fr: "cartes-inversees-tarot", it: "carte-rovesciate-tarocchi" },
  beginners: { es: "tarot-para-principiantes", en: "tarot-for-beginners", pt: "taro-para-iniciantes", fr: "tarot-debutant", it: "tarocchi-per-principianti" },
  questions: { es: "preguntas-al-tarot", en: "questions-to-ask-tarot", pt: "perguntas-para-o-taro", fr: "questions-a-poser-au-tarot", it: "domande-ai-tarocchi" },
  decks: { es: "tarot-marsella-rider-waite", en: "rider-waite-vs-marseille-tarot", pt: "taro-de-marselha-rider-waite", fr: "tarot-de-marseille-rider-waite", it: "tarocchi-marsiglia-rider-waite" },
  birthCards: { es: "cartas-de-nacimiento-tarot", en: "tarot-birth-cards", pt: "cartas-de-nascimento-taro", fr: "cartes-de-naissance-tarot", it: "carte-di-nascita-tarocchi" },
} satisfies Record<string, Partial<Record<Locale, string>>>;
export type GuideKey = keyof typeof GUIDES;

/** La guía `key` en ese idioma, si está escrita. */
export const guide = (key: GuideKey, lang: Locale): Post | undefined => {
  const slug = (GUIDES[key] as Partial<Record<Locale, string>>)[lang];
  return slug ? getPost(lang, slug) : undefined;
};

export const postsFor = (lang: Locale) =>
  posts.filter((p) => p.lang === lang).sort((a, b) => b.published.localeCompare(a.published));

export const getPost = (lang: Locale, slug: string) => posts.find((p) => p.lang === lang && p.slug === slug);

/** Solo los idiomas con artículos tienen blog (índice, enlace en el menú y entradas en el sitemap). */
export const hasBlog = (lang: Locale) => posts.some((p) => p.lang === lang);
export const blogLocales = locales.filter(hasBlog);

export const blogUrl = (lang: Locale) => `/${lang}/blog/`;
export const postUrl = (lang: Locale, slug: string) => `/${lang}/blog/${slug}/`;

/**
 * Imagen grande de cada artículo (1200×675, 16:9): `og:image`, `twitter:image` y `image` del JSON-LD.
 * Google Discover solo enseña imágenes de 1.200 px de ancho o más. La genera `npm run og` en `public/og/blog/`;
 * si falta (artículo nuevo sin generar), la página usa la de la portada.
 */
export const POST_IMAGE_SIZE = { width: 1200, height: 675 } as const;
export const postImage = (p: Pick<Post, "lang" | "slug">) => `/og/blog/${p.lang}/${p.slug}.jpg`;

/** URL del mismo artículo en cada idioma en que existe (él incluido), según `GUIDES`. */
export function postLanguages(p: Post): Partial<Record<Locale, string>> {
  const out: Partial<Record<Locale, string>> = { [p.lang]: postUrl(p.lang, p.slug) };
  const group = Object.values(GUIDES).find((g) => (g as Partial<Record<Locale, string>>)[p.lang] === p.slug) as
    | Partial<Record<Locale, string>>
    | undefined;
  for (const [l, slug] of Object.entries(group ?? {}) as [Locale, string][]) {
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
