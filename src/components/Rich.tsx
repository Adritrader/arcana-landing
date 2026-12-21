import { appUrl, site, webAppHost, type AppFrom, type CtaLocation } from "@/config/site";
import { postUrl } from "@/content/blog";
import { cardUrl } from "@/content/cards";
import type { Locale } from "@/i18n/config";
import { pageKeys, pageUrl, type PageKey } from "@/i18n/pages";

const tokens: Record<string, string> = {
  brand: site.name,
  company: site.company,
  email: site.contactEmail,
  site: new URL(site.url).host,
  app: webAppHost,
};

/** Sustituye `{brand}`, `{email}`… por los datos de `config/site.ts`. */
export const fillTokens = (s: string) => s.replace(/\{(\w+)\}/g, (m, k: string) => tokens[k] ?? m);

/** `from`: la página donde está el enlace, para los `utm_*` de los enlaces a la app (por defecto, una página legal). */
export function resolveHref(href: string, lang: Locale, from: AppFrom = { lang, page: "legal" }): string {
  if (href.startsWith("@")) {
    const key = href.slice(1) as PageKey;
    if (pageKeys.includes(key)) return pageUrl(key, lang);
  }
  if (href.startsWith("card:")) return cardUrl(href.slice(5), lang);
  if (href.startsWith("blog:")) return postUrl(lang, href.slice(5));
  if (href.startsWith("app:")) return appUrl(href.slice(4) as CtaLocation, from);
  return href;
}

/**
 * Texto con marcado mínimo: `[texto](destino)` y `**negrita**` (formato de `content/legal` y `content/blog`).
 * Destinos especiales: `@terms`…, `card:<id>`, `blog:<slug>` y `app:<location>` (ver `content/blog/types.ts`).
 * Los enlaces a otros sitios se abren en otra pestaña.
 */
export function Rich({ text, lang, from }: { text: string; lang: Locale; from?: AppFrom }) {
  const s = fillTokens(text);
  const out: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[3] !== undefined) {
      out.push(<strong key={m.index}>{m[3]}</strong>);
    } else {
      const href = resolveHref(m[2], lang, from);
      // Las páginas de significados y la app son de la casa: se abren en la misma pestaña.
      const external = /^https?:\/\//.test(href) && !href.startsWith(site.webAppUrl) && !href.startsWith(site.url);
      const cta = m[2].startsWith("app:") ? { "data-cta": m[2].slice(4) } : {};
      out.push(
        <a key={m.index} href={href} {...cta} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {m[1]}
        </a>,
      );
    }
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return <>{out}</>;
}
