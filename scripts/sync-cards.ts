/**
 * Copia de la app (repo `arcana`) todo lo que la landing publica de las 78 cartas:
 *
 * - `src/content/cards.generated.ts`: nombre, slug, palabras clave y sí o no (blog y enlaces).
 * - `src/content/meanings/<idioma>.json`: el texto completo de cada carta (páginas `/xx/tarot/`).
 * - `public/img/cards/<idioma>/<id>.webp`: la imagen de cada carta, con el arte y el nombre de la app.
 *
 * Los textos son de la app: así la web dice exactamente lo mismo que ella. El resultado se guarda
 * en git, porque Vercel compila la landing sin el repo de la app.
 *
 *   npm run sync:cards                 # app en ../arcana
 *   npm run sync:cards -- <ruta-app>
 *
 * Vuelve a lanzarlo cuando cambien en la app los textos, las correspondencias o el arte de las cartas.
 * Se relanza dentro de la carpeta de la app, con su `tsx`, para que resuelvan sus alias `@/` y `@shared/`.
 */
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const LANGS = ["es", "en", "pt", "fr", "it"] as const;
type Lang = (typeof LANGS)[number];
const SUITS = ["bastos", "copas", "espadas", "oros"] as const;

/** La misma función que usaba la app para las URL de significados: los slugs no deben cambiar. */
const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Lo justo de los tipos de la app (`src/data/types.ts`).
type AppCard = {
  id: string;
  arcana: "mayor" | "menor";
  number: number;
  numeral: string;
  suit?: (typeof SUITS)[number];
  name: string;
  element: string;
  astro?: string;
  keywords: { up: string[]; rev: string[] };
  meaning: { up: string; rev: string };
  love: string;
  work: string;
  advice: string;
  yesNo: "sí" | "no" | "quizás";
};

if (process.env.SYNC_LANDING) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
} else {
  // Primera fase, desde la landing: relanzarse dentro de la app.
  const app = resolve(process.argv[2] ?? "../arcana");
  const tsx = join(app, "node_modules/tsx/dist/cli.mjs");
  const r = spawnSync(process.execPath, [tsx, __filename], { cwd: app, stdio: "inherit", env: { ...process.env, SYNC_LANDING: process.cwd() } });
  process.exit(r.status ?? 1);
}

async function main() {
  const APP = process.cwd();
  const OUT = process.env.SYNC_LANDING!;
  const load = async (rel: string) => import(pathToFileURL(join(APP, rel)).href);

  await load("src/i18n/cards/all.ts");
  await load("src/i18n/lore/all.ts");
  const { getCards } = await load("src/data/cards.ts");
  const { cardFacts } = await load("src/data/correspondences.ts");
  const { getLore } = await load("src/i18n/lore/index.ts");
  const { CARD_META } = await load("src/i18n/cards/meta.ts");
  const { cardFace } = await load("src/cards/art/face.ts");
  const { svgToString } = await load("src/cards/svg/toString.ts");
  const ui: Record<Lang, any> = Object.fromEntries(await Promise.all(LANGS.map(async (l) => [l, (await load(`src/i18n/ui/${l}.ts`)).default])));
  // Dependencias nativas de la app (no están en la landing).
  const req = createRequire(join(APP, "package.json"));
  const { Resvg } = req("@resvg/resvg-js");
  const sharp = req("sharp");

  const byLang = Object.fromEntries(LANGS.map((l) => [l, getCards(l) as AppCard[]])) as Record<Lang, AppCard[]>;
  const ids = byLang.es.map((c) => c.id);
  const card = (l: Lang, id: string) => byLang[l].find((c) => c.id === id)!;
  for (const l of LANGS) {
    const slugs = new Set(byLang[l].map((c) => slugify(c.name)));
    if (byLang[l].length !== 78 || slugs.size !== 78) throw new Error(`${l}: hacen falta 78 cartas con URL distintas`);
  }

  // Fecha real del último cambio de los textos (sale en el sitemap y en los datos estructurados).
  const updated = execFileSync("git", ["log", "-1", "--format=%cs", "--", "src/i18n/cards", "src/i18n/lore", "src/data/correspondences.ts"], { cwd: APP })
    .toString()
    .trim();

  // 1. Datos ligeros para el blog.
  const light = ids.map((id) => {
    const es = card("es", id);
    const text = Object.fromEntries(LANGS.map((l) => [l, { name: card(l, id).name, slug: slugify(card(l, id).name), up: card(l, id).keywords.up, rev: card(l, id).keywords.rev }]));
    return { id, major: es.arcana === "mayor", n: es.number, ...(es.suit ? { suit: es.suit } : {}), yesNo: es.yesNo, text };
  });
  const suitNames = Object.fromEntries(LANGS.map((l) => [l, CARD_META[l].suitName]));
  writeFileSync(
    join(OUT, "src/content/cards.generated.ts"),
    `/**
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
${light.map((c) => `  ${JSON.stringify(c)},`).join("\n")}
];
`,
  );

  // 2. Texto completo de cada carta, un JSON por idioma (una carta por línea, para ver bien los cambios).
  mkdirSync(join(OUT, "src/content/meanings"), { recursive: true });
  for (const l of LANGS) {
    const u = ui[l];
    const meta = CARD_META[l];
    const labels = {
      love: u.card.love,
      work: u.card.work,
      yesNo: u.card.yesNo,
      yes: u.spreads.yes,
      no: u.spreads.no,
      maybe: u.spreads.maybe,
      correspondences: u.lore.correspondences,
      symbols: u.lore.symbols,
      symbolsNote: u.lore.symbolsNote,
      history: u.lore.history,
    };
    const cards = ids.map((id) => {
      const c = card(l, id);
      const lore = getLore(id, l) as [string, string] | undefined;
      if (!lore) throw new Error(`${l}: falta la historia de ${id}`);
      return {
        id,
        slug: slugify(c.name),
        name: c.name,
        numeral: c.numeral,
        major: c.arcana === "mayor",
        ...(c.suit ? { suit: c.suit } : {}),
        ...(c.astro ? { astro: c.astro } : {}),
        element: meta.element[c.element],
        up: c.keywords.up,
        rev: c.keywords.rev,
        meaningUp: c.meaning.up,
        meaningRev: c.meaning.rev,
        love: c.love,
        work: c.work,
        advice: c.advice,
        yesNo: c.yesNo,
        facts: cardFacts(c, l, u) as [string, string][],
        symbols: lore[0],
        history: lore[1],
      };
    });
    const head = JSON.stringify({ updated, labels, suits: meta.suitName });
    writeFileSync(join(OUT, `src/content/meanings/${l}.json`), `${head.slice(0, -1)},"cards":[\n${cards.map((c) => JSON.stringify(c)).join(",\n")}\n]}\n`);
  }

  // 3. Imágenes: el mismo arte «celeste» que la app, con el nombre de la carta en cada idioma.
  const fontFiles = [
    "node_modules/@expo-google-fonts/instrument-serif/400Regular/InstrumentSerif_400Regular.ttf",
    "node_modules/@expo-google-fonts/instrument-sans/600SemiBold/InstrumentSans_600SemiBold.ttf",
  ].map((f) => join(APP, f));
  for (const l of LANGS) {
    const dir = join(OUT, "public/img/cards", l);
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    for (const c of byLang[l]) {
      const svg = svgToString(cardFace(c.id, { style: "celeste", labels: { name: c.name, numeral: c.numeral } }));
      const png = new Resvg(svg, { fitTo: { mode: "width", value: 420 }, font: { fontFiles, loadSystemFonts: false, defaultFontFamily: "Instrument Sans" } }).render().asPng();
      await sharp(png).webp({ quality: 78 }).toFile(join(dir, `${c.id}.webp`));
    }
    console.log(`✓ ${l}: 78 cartas (texto e imagen)`);
  }
  console.log(`✓ Textos de la app actualizados el ${updated}`);
}
