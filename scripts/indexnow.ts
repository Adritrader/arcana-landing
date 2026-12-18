/**
 * Avisa por IndexNow de las URL nuevas o cambiadas. Lo leen Bing (que alimenta la búsqueda de ChatGPT, Copilot
 * y DuckDuckGo), Yandex, Seznam y Naver; Google no lo usa (para Google, Search Console y el sitemap).
 *
 * Se lanza a mano DESPUÉS de que Vercel haya publicado el cambio (si no, el buscador vería la versión vieja):
 *   npm run indexnow -- /es/blog/tirada-cruz-celta/ /es/blog/          ← solo esas URL (lo normal)
 *   npm run indexnow -- --since=2026-12-17                             ← las del sitemap con lastmod desde esa fecha
 *   npm run indexnow -- --all                                          ← todo el sitemap (la primera vez)
 *
 * No reenvíes URL que no han cambiado: IndexNow lo tolera, pero pierde confianza en el sitio.
 * En Git Bash, escribe las rutas sin la barra inicial (`es/blog/`) o con la URL completa: convierte `/es/` en una
 * ruta de Windows. En PowerShell no pasa.
 *
 * Sin `process.exit()`: en Windows, salir así con conexiones de `fetch` abiertas hace fallar a Node.
 */
import { site } from "../src/config/site";

const ENDPOINT = "https://api.indexnow.org/indexnow";
const host = new URL(site.url).host;
const key = site.indexNowKey;
const keyLocation = `${site.url}/${key}.txt`;

async function sitemapUrls(since?: string): Promise<string[]> {
  const res = await fetch(`${site.url}/sitemap.xml`);
  if (!res.ok) throw new Error(`No se pudo leer el sitemap: ${res.status}`);
  const xml = await res.text();
  const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
    loc: /<loc>([^<]+)<\/loc>/.exec(m[1])?.[1] ?? "",
    lastmod: /<lastmod>([^<]+)<\/lastmod>/.exec(m[1])?.[1],
  }));
  return entries.filter((e) => e.loc && (!since || (e.lastmod && e.lastmod.slice(0, 10) >= since))).map((e) => e.loc);
}

async function main() {
  const args = process.argv.slice(2);
  const since = args.find((a) => a.startsWith("--since="))?.slice(8);
  const all = args.includes("--all");
  const given = args.filter((a) => !a.startsWith("--")).map((a) => new URL(a, site.url).href);

  const urls = all || since ? await sitemapUrls(since) : given;
  if (!urls.length) {
    throw new Error("Nada que enviar. Uso: npm run indexnow -- <rutas o URL> | --since=AAAA-MM-DD | --all");
  }
  const foreign = urls.filter((u) => new URL(u).host !== host);
  if (foreign.length) throw new Error(`Solo se pueden enviar URL de ${host}: ${foreign.join(", ")}`);

  // El buscador comprueba la clave en el dominio: si aún no está publicada, el envío no vale.
  const live = await fetch(keyLocation).then((r) => (r.ok ? r.text() : ""));
  if (live.trim() !== key) throw new Error(`${keyLocation} no responde con la clave: publica la web antes de enviar.`);

  for (let i = 0; i < urls.length; i += 10_000) {
    const urlList = urls.slice(i, i + 10_000);
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key, keyLocation, urlList }),
    });
    // 200 y 202: recibido. 403: clave no válida. 422: URL de otro dominio. 429: demasiados envíos.
    console.log(`IndexNow: ${res.status} ${res.statusText} · ${urlList.length} URL`);
    if (!res.ok) throw new Error(await res.text());
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exitCode = 1;
});
