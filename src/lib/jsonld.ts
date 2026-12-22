import { site } from "@/config/site";
import { htmlLang, locales } from "@/i18n/config";

/** `@id` de la marca. La portada lleva la ficha completa; el resto de páginas, `orgNode()` con el mismo `@id`. */
export const ORG_ID = `${site.url}/#organization`;
/** `@id` del sitio entero (todos los idiomas). */
export const WEBSITE_ID = `${site.url}/#website`;

/**
 * La marca, con nombre, web y logo, para el JSON-LD de cada página. Los buscadores y asistentes con IA leen
 * las páginas de una en una: con solo `{ "@id": … }`, el autor de un artículo o de una carta no tendría nombre.
 */
export const orgNode = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: site.name,
  url: site.url,
  logo: `${site.url}/apple-touch-icon.png`,
});

/**
 * El sitio, idéntico en la raíz `/` y en las 5 portadas: un mismo `@id` no puede tener dos `url`. Google saca el
 * nombre que enseña en los resultados («Mistique Tarot» sobre la URL) del `WebSite` de la raíz del dominio.
 */
export const websiteNode = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: site.name,
  url: `${site.url}/`,
  inLanguage: locales.map((l) => htmlLang[l]),
  publisher: { "@id": ORG_ID },
});

/** JSON-LD listo para `<script type="application/ld+json">` (escapa `<` para que no cierre la etiqueta). */
export const toJsonLd = (data: object | object[]) => JSON.stringify(data).replace(/</g, "\\u003c");
