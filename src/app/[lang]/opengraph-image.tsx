import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getDictionary } from "@/i18n";
import { isLocale, locales } from "@/i18n/config";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Mistique Tarot";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

function star(cx: number, cy: number, o: number, i: number, n = 8) {
  let d = "";
  for (let k = 0; k < n * 2; k++) {
    const r = k % 2 ? i : o;
    const a = (Math.PI / n) * k - Math.PI / 2;
    d += `${k ? "L" : "M"}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  }
  return d + "Z";
}

/** Imagen OG 1200×630: carta revelada sobre fondo `night` + titular (brief §5). */
export default async function OgImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDictionary(isLocale(lang) ? lang : "es");
  const serif = await readFile(
    join(process.cwd(), "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff"),
  );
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
    { ...size, fonts: [{ name: "Instrument Serif", data: serif, weight: 400, style: "normal" }] },
  );
}
