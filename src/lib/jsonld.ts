import { site } from "@/config/site";

/** `@id` de la marca. La portada lleva la ficha completa; el resto de páginas, `orgNode()` con el mismo `@id`. */
export const ORG_ID = `${site.url}/#organization`;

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

/** JSON-LD listo para `<script type="application/ld+json">` (escapa `<` para que no cierre la etiqueta). */
export const toJsonLd = (data: object | object[]) => JSON.stringify(data).replace(/</g, "\\u003c");
