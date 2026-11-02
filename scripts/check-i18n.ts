/**
 * Comprueba que los cinco idiomas tienen exactamente las mismas claves, el mismo nº de
 * elementos en las listas y los mismos marcadores {x} que el español (referencia).
 * Uso: npm run check:i18n
 */
import { dictionaries } from "../src/i18n";
import { locales } from "../src/i18n/config";

type Json = string | number | Json[] | { [k: string]: Json };

const ref = dictionaries.es as unknown as Json;
let errors = 0;

const placeholders = (s: string) => (s.match(/\{\w+\}/g) || []).sort().join(",");

function walk(a: Json, b: Json | undefined, path: string, lang: string) {
  if (b === undefined) {
    console.error(`✗ [${lang}] falta ${path}`);
    errors++;
    return;
  }
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) {
      console.error(`✗ [${lang}] ${path}: la lista debe tener ${a.length} elementos`);
      errors++;
      return;
    }
    a.forEach((v, i) => walk(v, b[i], `${path}[${i}]`, lang));
  } else if (typeof a === "object") {
    const bo = b as Record<string, Json>;
    for (const k of Object.keys(a)) walk(a[k], bo[k], `${path}.${k}`, lang);
    for (const k of Object.keys(bo)) if (!(k in a)) {
      console.error(`✗ [${lang}] sobra ${path}.${k}`);
      errors++;
    }
  } else if (typeof a === "string") {
    if (typeof b !== "string" || !b.trim()) {
      console.error(`✗ [${lang}] ${path} vacío`);
      errors++;
    } else if (placeholders(a) !== placeholders(b)) {
      console.error(`✗ [${lang}] ${path}: marcadores ${placeholders(b) || "∅"} ≠ ${placeholders(a) || "∅"}`);
      errors++;
    }
  }
}

for (const l of locales) if (l !== "es") walk(ref, dictionaries[l] as unknown as Json, l, l);

if (errors) {
  console.error(`\n${errors} problema(s) de traducción.`);
  process.exit(1);
}
console.log(`✓ i18n OK: ${locales.join(", ")}`);
