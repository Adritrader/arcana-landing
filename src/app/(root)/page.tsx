import { defaultLocale, htmlLang, localeNames, locales } from "@/i18n/config";
import { dictionaries } from "@/i18n";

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
        <div>
          <p style={{ fontSize: 28, margin: "0 0 16px" }}>Mistique Tarot</p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
            {locales.map((l) => (
              <li key={l}>
                <a href={`/${l}/`} hrefLang={htmlLang[l]} lang={htmlLang[l]} title={dictionaries[l].root.choose} style={{ color: "#E8CF9A" }}>
                  {localeNames[l]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
