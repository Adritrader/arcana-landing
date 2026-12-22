import { defaultLocale, htmlLang, localeNames, locales } from "@/i18n/config";
import { dictionaries } from "@/i18n";
import { orgNode, toJsonLd, websiteNode } from "@/lib/jsonld";

/**
 * `/` → `/es/`, `/en/`… según la elección guardada o el idioma del navegador.
 * Es un export estático, así que la redirección se hace con un script inline mínimo
 * (antes de pintar nada). Sin JS, o para buscadores, se muestra la lista de idiomas.
 *
 * Si se prefiere hacerlo en el servidor por `Accept-Language`, ver la opción `i18n`
 * de Firebase Hosting descrita en el README.
 */
const supported = JSON.stringify(locales);
const redirect = `(function(){try{var s=${supported},d="${defaultLocale}",p=null;try{p=localStorage.getItem("mistique_lang")}catch(e){}
if(!p||s.indexOf(p)<0){var ls=navigator.languages||[navigator.language||d];for(var i=0;i<ls.length;i++){var c=String(ls[i]).slice(0,2).toLowerCase();if(s.indexOf(c)>=0){p=c;break}}}
location.replace("/"+(p||d)+"/"+location.search+location.hash)}catch(e){}})();`;

export default function RootPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: redirect }} />
      <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
        <div style={{ maxWidth: 640 }}>
          <h1 style={{ fontSize: 28, fontWeight: 400, margin: "0 0 16px" }}>Mistique Tarot</h1>
          {/* Los buscadores y asistentes con IA no ejecutan el script: con la descripción de cada idioma saben qué es la web. */}
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 16 }}>
            {locales.map((l) => (
              <li key={l} lang={htmlLang[l]}>
                <a href={`/${l}/`} hrefLang={htmlLang[l]} title={dictionaries[l].root.choose} style={{ color: "#E8CF9A" }}>
                  {localeNames[l]}
                </a>
                <p style={{ margin: "4px 0 0", fontSize: 14, opacity: 0.75 }}>{dictionaries[l].meta.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </main>
      {/* El `WebSite` va aquí, en la raíz del dominio: es de donde Google saca el nombre del sitio. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd([orgNode(), websiteNode()]) }} />
    </>
  );
}
