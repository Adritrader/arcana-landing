import type { Locale } from "@/i18n/config";
import type { Suit } from "../cards.generated";

/**
 * Formato de los artículos del blog (el mismo marcado que `content/legal`):
 * - `[texto](destino)` es un enlace. Además de URL y `@terms`…, admite:
 *   `card:m17` → página de significado de esa carta (en la app web, en el idioma actual);
 *   `blog:slug` → otro artículo del blog en el mismo idioma;
 *   `app:cta` → la app web, con `utm_content=cta` para medir el clic.
 * - `**texto**` va en negrita.
 */
export type PostBlock =
  | string
  | { h3: string }
  | { list: string[] }
  /** Lista numerada (pasos). */
  | { steps: string[] }
  /** La primera fila es la cabecera. */
  | { table: string[][] }
  /** Recuadro destacado (resumen). */
  | { note: string[] }
  /** Llamada a la app: título y texto propios; el botón lleva `data-cta="blog_<slug>"`. */
  | { cta: { title: string; text: string; button: string } }
  /** Cartas con su número, palabras clave (de la app), un texto propio y enlace a su significado. */
  | { cards: [id: string, text: string][] }
  /** Tabla de sí o no de un grupo de cartas, con la respuesta derecha e invertida (reglas de la app). */
  | { yesNo: "majors" | Suit };

export type PostSection = { h: string; blocks: PostBlock[] };

export type Post = {
  slug: string;
  lang: Locale;
  /** El mismo artículo en otros idiomas (slug), para `hreflang`. */
  translations?: Partial<Record<Locale, string>>;
  /** Titular (H1). */
  title: string;
  /** `<title>`: hasta ~60 caracteres; el nombre de la marca se añade solo si cabe. */
  metaTitle: string;
  /** Meta descripción: 120-155 caracteres. */
  description: string;
  /** Resumen para el índice del blog. */
  excerpt: string;
  /** Búsqueda principal y secundarias (documentación y comprobaciones; no se pintan). */
  keywords: string[];
  /** Carta de la portada del artículo (arcano mayor: hay imagen en `public/cards`). */
  cover: string;
  published: string;
  updated: string;
  intro: PostBlock[];
  sections: PostSection[];
  /** Otros artículos al final (slugs del mismo idioma). */
  related: string[];
};
