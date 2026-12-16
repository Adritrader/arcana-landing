/**
 * Genera versiones ligeras de los 22 arcanos mayores de cada baraja histórica para la landing.
 * Origen: `assets/decks/<carpeta>/mNN.webp` (480 px, ~90 KB) → `public/cards/<carpeta>/mNN.webp` (300 px, ~27 KB).
 * Los originales están fuera de `public/` para no publicarlos: ninguna página los usa.
 * Uso: npm run cards:landing (volver a ejecutar si cambian las barajas de `assets/decks/`).
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { decks } from "../src/config/content";

const WIDTH = 300;
const root = path.join(__dirname, "..");

async function main() {
  let n = 0;
  for (const deck of decks) {
    if (!deck.folder) continue;
    const out = path.join(root, "public", "cards", deck.folder);
    await mkdir(out, { recursive: true });
    for (let i = 0; i < 22; i++) {
      const file = `m${String(i).padStart(2, "0")}.webp`;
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
