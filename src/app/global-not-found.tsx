import type { Metadata } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/600.css";
import "@/styles/not-found.css";
import { meaningsUrl, site } from "@/config/site";
import { dictionaries } from "@/i18n";
import { defaultLocale, htmlLang, localeNames, locales } from "@/i18n/config";
import { Logo } from "@/components/Logo";

/**
 * 404 de todo el sitio (`experimental.globalNotFound`): hay tres layouts raíz —`(root)`, `[lang]` y `admin`—,
 * así que no hay uno común del que colgar un `not-found.tsx`. No pasa por ningún layout: trae sus propios
 * estilos, ligeros. Muestra el idioma de la URL (`/en/…`), el guardado o el del navegador; sin JS, español.
 */
export const metadata: Metadata = {
  title: `404 — ${site.name}`,
  robots: { index: false, follow: true },
  icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
};

const pick = `(function(){try{var s=${JSON.stringify(locales)},p=location.pathname.split("/")[1],l=s.indexOf(p)>=0?p:null;
if(!l){try{l=localStorage.getItem("mistique_lang")}catch(e){}if(s.indexOf(l)<0)l=null}
if(!l){var n=navigator.languages||[navigator.language||""];for(var i=0;i<n.length&&!l;i++){var c=String(n[i]).slice(0,2).toLowerCase();if(s.indexOf(c)>=0)l=c}}
if(!l)return;var b=document.querySelectorAll("[data-nf]");for(var j=0;j<b.length;j++)b[j].hidden=b[j].getAttribute("data-nf")!==l;
document.documentElement.lang=document.querySelector('[data-nf="'+l+'"]').lang}catch(e){}})();`;

export default function GlobalNotFound() {
  return (
    <html lang={htmlLang[defaultLocale]}>
      <body className="nf">
        <main className="nf__main">
          <a href="/" className="nf__logo" aria-label={site.name}>
            <Logo size={44} />
          </a>
          <p className="nf__code" aria-hidden="true">
            4<span>✦</span>4
          </p>
          {locales.map((l) => {
            const t = dictionaries[l].notFound;
            return (
              <section key={l} data-nf={l} lang={htmlLang[l]} hidden={l !== defaultLocale}>
                <h1 className="nf__title">{t.title}</h1>
                <p className="nf__text">{t.text}</p>
                <div className="nf__actions">
                  <a className="nf__btn nf__btn--gold" href={`/${l}/`}>
                    {t.home}
                  </a>
                  <a className="nf__btn" href={meaningsUrl(l)}>
                    {t.meanings}
                  </a>
                </div>
              </section>
            );
          })}
          <ul className="nf__langs">
            {locales.map((l) => (
              <li key={l}>
                <a href={`/${l}/`} hrefLang={htmlLang[l]} lang={htmlLang[l]}>
                  {localeNames[l]}
                </a>
              </li>
            ))}
          </ul>
        </main>
        <script dangerouslySetInnerHTML={{ __html: pick }} />
      </body>
    </html>
  );
}
