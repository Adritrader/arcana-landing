/**
 * Copia de la app lo que necesitan las tiradas gratis de la landing:
 * - `src/tarot/shared/`: la lógica de las tiradas (sí o no, tendencia, dignidades), tal cual está en la app.
 * - `src/tarot/data/<idioma>.json`: los textos de las 78 cartas y las frases de la app que usan las tiradas.
 *
 * Los textos son los mismos que publica la app (escritos a mano, sin IA). No se editan aquí:
 * se cambian en la app y se vuelve a ejecutar `npm run sync:tarot`.
 * Uso: npm run sync:tarot   (APP_DIR=../arcana por defecto)
 */
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.join(__dirname, "..");
const app = path.resolve(root, process.env.APP_DIR || "../arcana");
const langs = ["es", "en", "pt", "fr", "it"] as const;
type Lang = (typeof langs)[number];

/** Igual que `slugify` de `scripts/build-seo.ts` en la app: así los enlaces a los significados coinciden. */
const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const ROMAN = ["0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];
const SUITS = ["bastos", "copas", "espadas", "oros"] as const;
const SHARED = ["deck.ts", "consult.ts", "reading.ts"];

const load = async (file: string) => (await import(pathToFileURL(path.join(app, file)).href)).default;

async function main() {
  // 1. Lógica compartida, copiada sin cambios.
  const sharedOut = path.join(root, "src", "tarot", "shared");
  await mkdir(sharedOut, { recursive: true });
  for (const f of SHARED) {
    const src = await readFile(path.join(app, "shared", f), "utf8");
    await writeFile(path.join(sharedOut, f), `// Copiado de la app (shared/${f}) por scripts/sync-tarot.ts. No editar aquí.\n${src}`);
  }

  // 2. Textos por idioma.
  const deck = await import(pathToFileURL(path.join(app, "shared", "deck.ts")).href);
  const metaAll = (await import(pathToFileURL(path.join(app, "src", "i18n", "cards", "meta.ts")).href)).CARD_META;
  const seoSrc = await readFile(path.join(app, "scripts", "seo-texts.ts"), "utf8");
  const seoPaths = [...seoSrc.matchAll(/path: '([^']+)'/g)].map((m) => m[1]);
  if (seoPaths.length !== 5) throw new Error("No encuentro las 5 rutas de significados en scripts/seo-texts.ts");

  const dataOut = path.join(root, "src", "tarot", "data");
  await mkdir(dataOut, { recursive: true });

  for (const [li, lang] of langs.entries()) {
    const T = await load(`src/i18n/cards/${lang}.ts`);
    const ui = await load(`src/i18n/ui/${lang}.ts`);
    const M = metaAll[lang as Lang];
    const cards: Record<string, unknown>[] = [];
    T.majors.forEach((m: any, i: number) => {
      const id = `m${String(i).padStart(2, "0")}`;
      cards.push({
        id, name: m.name, numeral: ROMAN[i], major: true, element: deck.cardElement(id), astro: M.astro[i],
        up: m.up, rev: m.rev, meaningUp: m.meaningUp, meaningRev: m.meaningRev,
        love: m.love, work: m.work, advice: m.advice, yesNo: deck.cardYesNo(id), slug: slugify(m.name),
      });
    });
    SUITS.forEach((suit) => {
      T.minors[suit].forEach((row: string[], ri: number) => {
        const [kUp, kRev, up, rev, love, work, advice] = row;
        const number = ri + 1;
        const id = `${suit}-${String(number).padStart(2, "0")}`;
        const rank = M.ranks[ri];
        const name = `${rank} ${M.suitOf[suit]}`;
        cards.push({
          id, name, numeral: number === 1 || number > 10 ? rank : ROMAN[number], major: false, suit,
          element: deck.cardElement(id), up: kUp.split(",").map((s) => s.trim()), rev: kRev.split(",").map((s) => s.trim()),
          meaningUp: up, meaningRev: rev, love, work, advice, yesNo: deck.cardYesNo(id), slug: slugify(name),
        });
      });
    });
    if (cards.length !== 78 || new Set(cards.map((c) => c.slug)).size !== 78) throw new Error(`Cartas o slugs incorrectos en ${lang}`);

    const data = {
      lang,
      meaningsPath: seoPaths[li],
      cards,
      suitName: M.suitName,
      suitTheme: M.suitTheme,
      element: M.element,
      ui: {
        yes: ui.spreads.yes,
        no: ui.spreads.no,
        maybe: ui.spreads.maybe,
        reversed: ui.common.reversedCap,
        upright: ui.common.upright,
        synthesisTitle: ui.spreads.synthesisTitle,
        closing: ui.spreads.closing,
        synthesis: ui.spreads.synthesis,
        spreads: { "si-no": ui.spreadData["si-no"], tres: ui.spreadData.tres, amor: ui.spreadData.amor },
        predictionTitle: ui.prediction.title,
        today: ui.prediction.today,
        verdicts: ui.prediction.verdicts,
        tendency: ui.prediction.tendency,
        headline: { amor: ui.prediction.headline.amor, general: ui.prediction.headline.general },
        card: { meaning: ui.card.meaning, love: ui.card.love, work: ui.card.work, yesNo: ui.card.yesNo, advice: ui.card.advice },
        explain: {
          tendencyTitle: ui.explain.tendencyTitle,
          tendencyBody: ui.explain.tendencyBody,
          dignityTitle: ui.explain.dignityTitle,
          dignityBody: ui.explain.dignityBody,
        },
        dignitySummary: ui.variables.dignitySummary,
      },
    };
    await writeFile(path.join(dataOut, `${lang}.json`), JSON.stringify(data, null, 1) + "\n");
  }
  console.log(`✓ Lógica en src/tarot/shared/ y textos de ${langs.length} idiomas en src/tarot/data/ (desde ${app})`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
