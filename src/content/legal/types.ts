import type { LegalKey } from "@/i18n/pages";

/**
 * Formato de los textos legales. Dentro de cualquier texto:
 * - `[texto](destino)` es un enlace; `@terms`, `@privacy`, `@cookies`, `@legal`, `@contact` y
 *   `@newsletter` apuntan a esa página en el idioma actual.
 * - `**texto**` va en negrita.
 * - `{brand}`, `{company}`, `{email}`, `{site}` y `{app}` se sustituyen por los datos de `config/site.ts`.
 */
export type Block =
  | string
  | { list: string[] }
  /** La primera fila es la cabecera. */
  | { table: string[][] }
  /** Recuadro destacado (resumen). */
  | { note: string[] }
  /** Datos del titular (`owner` en `config/site.ts`). */
  | { owner: true }
  /** Botón que reabre el panel de cookies. */
  | { cookieButton: true };

export type LegalSection = { h: string; blocks: Block[] };

export type LegalDoc = {
  title: string;
  description: string;
  intro: Block[];
  sections: LegalSection[];
};

export type LegalContent = Record<LegalKey, LegalDoc>;
