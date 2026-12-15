import localFont from "next/font/local";

/**
 * Fuentes de la landing con `next/font/local` (los mismos archivos de `@fontsource`, solo el subconjunto latino,
 * que cubre los cinco idiomas). Next precarga las que pintan el primer pantallazo y crea fuentes de respaldo
 * con las medidas ajustadas, así que el texto no salta al cambiar de fuente.
 *
 * Se usan por variable CSS: `globals.css` define `--serif`, `--sans` y `--caps` a partir de `--font-*`.
 * Las rutas tienen que ser literales (las analiza el compilador).
 */

/** Titulares (Instrument Serif): el titular del hero es el LCP, se precarga. */
const serif = localFont({
  src: [
    { path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

/** Texto (Instrument Sans), se precarga. */
const sans = localFont({
  src: [
    { path: "../../node_modules/@fontsource/instrument-sans/files/instrument-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/instrument-sans/files/instrument-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../node_modules/@fontsource/instrument-sans/files/instrument-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});

/** Versalitas de marca y antetítulos (Cinzel): textos pequeños, sin precarga. */
const caps = localFont({
  src: [
    { path: "../../node_modules/@fontsource/cinzel/files/cinzel-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../node_modules/@fontsource/cinzel/files/cinzel-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-caps",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

/** Clases para `<html>`: declaran `--font-serif`, `--font-sans` y `--font-caps`. */
export const fontVariables = `${serif.variable} ${sans.variable} ${caps.variable}`;
