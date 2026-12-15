/**
 * Genera versiones ligeras de los 22 arcanos mayores de cada baraja histórica para la landing.
 * Origen: `assets/decks/<carpeta>/mNN.webp` (480 px, ~90 KB) → `public/cards/<carpeta>/mNN.webp` (300 px, ~27 KB).
 * De la baraja de las tiradas gratis (`TOOL_DECK`) genera además los 56 arcanos menores (el reverso se dibuja con CSS).
 * Los originales están fuera de `public/` para no publicarlos: ninguna página los usa.
 * Uso: npm run cards:landing (volver a ejecutar si cambian las barajas de `assets/decks/`).
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { decks } from "../src/config/content";

const WIDTH = 300;
/** Baraja de las tiradas gratis (`/es/tarot-si-o-no/`…): necesita las 78 cartas. */
export const TOOL_DECK = "rws-1909";
const MINORS = ["bastos", "copas", "espadas", "oros"].flatMap((s) => Array.from({ length: 14 }, (_, i) => `${s}-${String(i + 1).padStart(2, "0")}`));
const root = path.join(__dirname, "..");

async function main() {
  let n = 0;
  for (const deck of decks) {
    if (!deck.folder) continue;
    const out = path.join(root, "public", "cards", deck.folder);
    await mkdir(out, { recursive: true });
    const ids = Array.from({ length: 22 }, (_, i) => `m${String(i).padStart(2, "0")}`);
    if (deck.folder === TOOL_DECK) ids.push(...MINORS);
    for (const id of ids) {
      const file = `${id}.webp`;
      await sharp(path.join(root, "assets", "decks", deck.folder, file))
        .resize({ width: WIDTH })
        .webp({ quality: 70, effort: 6 })
        .toFile(path.join(out, file));
      n++;
    }
  }
  console.log(`✓ ${n} cartas en public/cards/`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
