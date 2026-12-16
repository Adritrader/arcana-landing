/**
 * Copia de la app los datos de las 78 cartas que usa el blog: nombre, slug de
 * su página de significado, palabras clave y respuesta de sí o no. Así los
 * artículos dicen exactamente lo mismo que la app y la landing se sigue
 * compilando sin el repo de la app (el resultado se guarda en git).
 *
 *   npm run sync:cards                 # app en ../arcana
 *   npm run sync:cards -- <ruta-app>
 *
 * Vuelve a lanzarlo cuando cambien los textos de las cartas en la app.
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const LANGS = ["es", "en", "pt", "fr", "it"] as const;
const SUITS = ["bastos", "copas", "espadas", "oros"] as const;
const app = resolve(process.argv[2] ?? "../arcana");
const load = async (rel: string) => import(pathToFileURL(resolve(app, rel)).href);

/** La misma función que usa la app para las URL de significados (`scripts/build-seo.ts`). */
const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

type MinorText = [string, string, string, string, string, string, string];
type Texts = { majors: { name: string; up: string[]; rev: string[] }[]; minors: Record<(typeof SUITS)[number], MinorText[]> };

async function main() {
const deck = await load("shared/deck.ts");
const { CARD_META } = await load("src/i18n/cards/meta.ts");
const texts: Record<string, Texts> = {};
for (const l of LANGS) texts[l] = (await load(`src/i18n/cards/${l}.ts`)).default;

const cards = (deck.CARD_IDS as string[]).map((id) => {
  const major = id.startsWith("m");
  const suit = major ? undefined : (id.split("-")[0] as (typeof SUITS)[number]);
  const n = major ? Number(id.slice(1)) : Number(id.split("-")[1]);
  const text = Object.fromEntries(
    LANGS.map((l) => {
      const t = texts[l];
      if (major) {
        const m = t.majors[n];
        return [l, { name: m.name, slug: slugify(m.name), up: m.up, rev: m.rev }];
      }
      const meta = CARD_META[l];
      const name = `${meta.ranks[n - 1]} ${meta.suitOf[suit!]}`;
      const row = t.minors[suit!][n - 1];
      const keys = (s: string) => s.split(",").map((k) => k.trim()).filter(Boolean);
      return [l, { name, slug: slugify(name), up: keys(row[0]), rev: keys(row[1]) }];
    }),
  );
  return { id, major, n, ...(suit ? { suit } : {}), yesNo: deck.cardYesNo(id), text };
});

const suitNames = Object.fromEntries(LANGS.map((l) => [l, CARD_META[l].suitName]));

const out = `/**
 * Generado por \`npm run sync:cards\` a partir de la app (no editar a mano).
 * Nombres, slugs de las páginas de significado, palabras clave y sí o no de las 78 cartas.
 */
import type { Locale } from "@/i18n/config";

export type Suit = ${SUITS.map((s) => `"${s}"`).join(" | ")};
export type YesNo = "sí" | "no" | "quizás";
export type CardText = { name: string; slug: string; up: string[]; rev: string[] };
export type CardInfo = { id: string; major: boolean; n: number; suit?: Suit; yesNo: YesNo; text: Record<Locale, CardText> };

export const SUIT_NAMES: Record<Locale, Record<Suit, string>> = ${JSON.stringify(suitNames, null, 2)};

export const CARDS: CardInfo[] = [
${cards.map((c) => `  ${JSON.stringify(c)},`).join("\n")}
];
`;
const file = "src/content/cards.generated.ts";
writeFileSync(file, out);
console.log(`✓ ${cards.length} cartas en ${file} (desde ${app})`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
