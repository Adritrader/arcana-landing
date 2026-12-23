/**
 * Genera las imágenes para compartir (Open Graph / Twitter):
 * - `public/og/<idioma>.png`, 1200×630: la de la portada y las páginas que no tienen una propia.
 * - `public/og/blog/<idioma>/<slug>.jpg`, 1200×675 (16:9): una por artículo, con su carta de portada y su
 *   titular. Va también en el `image` del JSON-LD: Google Discover solo enseña imágenes de 1.200 px de ancho o más.
 *
 * Son archivos estáticos con extensión a propósito: un `opengraph-image.tsx` en un export estático sale
 * sin extensión, el hosting lo sirve como `application/octet-stream` y además le añade la barra final
 * con una redirección, así que WhatsApp, Facebook o LinkedIn pueden no enseñar la vista previa.
 * Los de los artículos van en JPEG: con fotos de cartas pesan la mitad que en PNG.
 *
 * Uso: npm run og. Volver a ejecutarlo al publicar un artículo o si cambian su `metaTitle` o su `cover`,
 * y si cambian `hero.title`, `hero.micro` o `hero.cardName` (portada).
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { POST_IMAGE_SIZE, postImage, posts, readingMinutes, type Post } from "../src/content/blog";
import { cardImage } from "../src/content/cards";
import { dictionaries, fill } from "../src/i18n";
import { locales, type Locale } from "../src/i18n/config";

const OG_SIZE = { width: 1200, height: 630 };
const root = path.join(__dirname, "..");

type Fonts = { serif: Buffer; sans: Buffer; sansBold: Buffer };

function star(cx: number, cy: number, o: number, i: number, n = 8) {
  let d = "";
  for (let k = 0; k < n * 2; k++) {
    const r = k % 2 ? i : o;
    const a = (Math.PI / n) * k - Math.PI / 2;
    d += `${k ? "L" : "M"}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  }
  return d + "Z";
}

/** Estrellas de fondo, siempre las mismas (semilla fija): las imágenes no cambian si no cambia el texto. */
function Stars({ width, height }: { width: number; height: number }) {
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const dots = Array.from({ length: 90 }, () => ({
    x: Math.round(rnd() * width),
    y: Math.round(rnd() * height),
    r: rnd() > 0.88 ? 2 : 1.1,
    o: 0.2 + rnd() * 0.5,
  }));
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      {dots.map((d, k) => (
        <circle key={k} cx={d.x} cy={d.y} r={d.r} fill="#F2EFFA" opacity={d.o} />
      ))}
    </svg>
  );
}

const fontList = (f: Fonts) => [
  { name: "Instrument Serif", data: f.serif, weight: 400 as const, style: "normal" as const },
  { name: "Instrument Sans", data: f.sans, weight: 400 as const, style: "normal" as const },
  { name: "Instrument Sans", data: f.sansBold, weight: 600 as const, style: "normal" as const },
];

/** Portada: carta revelada sobre el fondo `night` y el titular de cada idioma. */
function renderHome(lang: Locale, fonts: Fonts) {
  const t = dictionaries[lang];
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
        <Stars {...OG_SIZE} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 0 0 90px", width: 720 }}>
          <div style={{ fontSize: 30, color: "#E8CF9A", letterSpacing: 6, textTransform: "uppercase", display: "flex" }}>Mistique Tarot</div>
          <div style={{ fontSize: 92, lineHeight: 1.02, marginTop: 24, fontFamily: "Instrument Serif", display: "flex" }}>{t.hero.title}</div>
          <div style={{ fontSize: 28, color: "#B4B0CC", marginTop: 28, display: "flex" }}>{t.final.note.split("·").slice(0, 2).join("·")}</div>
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
    { ...OG_SIZE, fonts: fontList(fonts) },
  );
}

/**
 * Artículo: el titular corto (`metaTitle`) y la carta de portada (Rider-Waite-Smith, dominio público).
 * Lo importante va lejos de los bordes: Facebook recorta un poco arriba y abajo para dejarla en 1,91:1.
 */
function renderPost(post: Post, card: string, fonts: Fonts) {
  const t = dictionaries[post.lang].blog;
  const { width, height } = POST_IMAGE_SIZE;
  const size = post.metaTitle.length > 44 ? 66 : 76;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "radial-gradient(circle at 78% 45%, #23284F 0%, #0D0F1F 62%)",
          color: "#F2EFFA",
          position: "relative",
          fontFamily: "Instrument Sans",
        }}
      >
        <Stars width={width} height={height} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 0 0 84px", width: 790 }}>
          <div style={{ fontSize: 26, fontWeight: 600, color: "#E8CF9A", letterSpacing: 5, textTransform: "uppercase", display: "flex" }}>
            {`Mistique Tarot · ${t.nav}`}
          </div>
          <div style={{ fontSize: size, lineHeight: 1.04, marginTop: 26, fontFamily: "Instrument Serif", display: "flex", maxWidth: 680 }}>
            {post.metaTitle}
          </div>
          <div style={{ fontSize: 28, color: "#B4B0CC", marginTop: 30, display: "flex" }}>{fill(t.readTime, { n: readingMinutes(post) })}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1 }}>
          <img
            src={card}
            width={262}
            height={452}
            style={{ borderRadius: 14, border: "2px solid #E8CF9A", boxShadow: "0 0 110px rgba(232,207,154,.35)", transform: "rotate(4deg)" }}
          />
        </div>
      </div>
    ),
    { width, height, fonts: fontList(fonts) },
  );
}

async function main() {
  const font = (file: string) => readFile(path.join(root, "node_modules/@fontsource", file));
  const fonts: Fonts = {
    serif: await font("instrument-serif/files/instrument-serif-latin-400-normal.woff"),
    sans: await font("instrument-sans/files/instrument-sans-latin-400-normal.woff"),
    sansBold: await font("instrument-sans/files/instrument-sans-latin-600-normal.woff"),
  };

  const out = path.join(root, "public", "og");
  await mkdir(out, { recursive: true });
  for (const lang of locales) {
    const png = Buffer.from(await renderHome(lang, fonts).arrayBuffer());
    await writeFile(path.join(out, `${lang}.png`), png);
    console.log(`✓ public/og/${lang}.png (${Math.round(png.length / 1024)} KB)`);
  }

  // Satori no lee WebP: cada carta se pasa a PNG una vez.
  const cards = new Map<string, string>();
  for (const post of posts) {
    const src = cardImage(post.cover);
    if (!src) throw new Error(`${post.lang}/${post.slug}: la portada (${post.cover}) no es un arcano mayor`);
    if (!cards.has(src)) {
      const png = await sharp(path.join(root, "public", src)).png().toBuffer();
      cards.set(src, `data:image/png;base64,${png.toString("base64")}`);
    }
    const png = Buffer.from(await renderPost(post, cards.get(src)!, fonts).arrayBuffer());
    const jpg = await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
    const file = path.join(root, "public", postImage(post));
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, jpg);
  }
  console.log(`✓ public/og/blog/: ${posts.length} artículos`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
