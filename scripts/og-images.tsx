/**
 * Genera la imagen para compartir (Open Graph / Twitter) de cada idioma: `public/og/<idioma>.png`, 1200×630.
 *
 * Son archivos estáticos con extensión a propósito: un `opengraph-image.tsx` en un export estático sale
 * sin extensión, el hosting lo sirve como `application/octet-stream` y además le añade la barra final
 * con una redirección, así que WhatsApp, Facebook o LinkedIn pueden no enseñar la vista previa.
 *
 * Uso: npm run og (volver a ejecutar si cambian `hero.title`, `hero.micro` o `hero.cardName`).
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { dictionaries } from "../src/i18n";
import { locales, type Locale } from "../src/i18n/config";

const OG_SIZE = { width: 1200, height: 630 };
const root = path.join(__dirname, "..");

function star(cx: number, cy: number, o: number, i: number, n = 8) {
  let d = "";
  for (let k = 0; k < n * 2; k++) {
    const r = k % 2 ? i : o;
    const a = (Math.PI / n) * k - Math.PI / 2;
    d += `${k ? "L" : "M"}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  }
  return d + "Z";
}

/** Carta revelada sobre el fondo `night` y el titular de cada idioma. */
function render(lang: Locale, serif: Buffer) {
  const t = dictionaries[lang];
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const dots = Array.from({ length: 90 }, () => ({
    x: Math.round(rnd() * 1200),
    y: Math.round(rnd() * 630),
    r: rnd() > 0.88 ? 2 : 1.1,
    o: 0.2 + rnd() * 0.5,
  }));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "radial-gradient(circle at 75% 40%, #1F2345 0%, #0D0F1F 60%)",
          color: "#F2EFFA",
          position: "relative",
        }}
      >
        <svg width="1200" height="630" style={{ position: "absolute", inset: 0 }}>
          {dots.map((d, k) => (
            <circle key={k} cx={d.x} cy={d.y} r={d.r} fill="#F2EFFA" opacity={d.o} />
          ))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 0 0 90px", width: 720 }}>
          <div style={{ fontSize: 30, color: "#E8CF9A", letterSpacing: 6, textTransform: "uppercase", display: "flex" }}>Mistique Tarot</div>
          <div style={{ fontSize: 92, lineHeight: 1.02, marginTop: 24, fontFamily: "Instrument Serif", display: "flex" }}>{t.hero.title}</div>
          <div style={{ fontSize: 28, color: "#B4B0CC", marginTop: 28, display: "flex" }}>{t.hero.micro.split("·").slice(0, 2).join("·")}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1 }}>
          <div
            style={{
              width: 270,
              height: 450,
              borderRadius: 18,
              border: "2px solid #E8CF9A",
              background: "linear-gradient(180deg, #1F2345, #11132A)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "26px 0",
              boxShadow: "0 0 120px rgba(232,207,154,.35)",
              transform: "rotate(4deg)",
            }}
          >
            <div style={{ color: "#E8CF9A", fontSize: 24, letterSpacing: 4, display: "flex" }}>XVII</div>
            <svg width="200" height="200" viewBox="0 0 200 200">
              <path d={star(100, 100, 82, 26)} fill="#F7E9C6" />
              <path d={star(100, 100, 40, 13)} fill="none" stroke="#E8CF9A" strokeWidth="2" />
            </svg>
            <div style={{ color: "#F2EFFA", fontSize: 34, fontFamily: "Instrument Serif", display: "flex" }}>{t.hero.cardName}</div>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Instrument Serif", data: serif, weight: 400, style: "normal" }] },
  );
}

async function main() {
  const serif = await readFile(path.join(root, "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff"));
  const out = path.join(root, "public", "og");
  await mkdir(out, { recursive: true });
  for (const lang of locales) {
    const png = Buffer.from(await render(lang, serif).arrayBuffer());
    await writeFile(path.join(out, `${lang}.png`), png);
    console.log(`✓ public/og/${lang}.png (${Math.round(png.length / 1024)} KB)`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
