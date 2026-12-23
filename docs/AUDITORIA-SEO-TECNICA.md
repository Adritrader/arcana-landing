# Auditoría SEO técnica e indexación — Mistique Tarot

Hecha el 22-12-2026 sobre `mistiquetarot.com`, de dos formas: el HTML del build (commit `19b5482`, 486 páginas) y la web en producción (códigos de respuesta, redirecciones y cabeceras). Incluye lo que la app (`app.mistiquetarot.com`) enseña a los buscadores, porque compite con la landing. La estrategia de contenido está en [ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md); aquí solo va lo técnico y la indexación.

**En una frase:** la base técnica está muy bien: ningún enlace roto, canonical y hreflang correctos en todo el sitio y un sitemap limpio. Lo que frena la indexación es que la web aún no está dada de alta del todo en Google ni en Bing, y que la app publica guías que compiten con el blog.

**Estado (23-12-2026):**
- ✅ **Sitemap reenviado** en Search Console (22-12-2026).
- ✅ **Landing, publicado el 22-12-2026:** [A4](#a4), [A5](#a5) y de [A9](#a9) a [A13](#a13).
- ✅ **App, publicado el 22-12-2026:** [A3](#a3). Sus guías salen de Google, las que chocaban con el blog redirigen a él y su sitemap va vacío.
- ✅ **23-12-2026:** la barra de la oferta en el móvil ([A6](#a6)), una imagen grande por artículo ([A7](#a7)), `noindex` en las pantallas de la app ([A15](#a15)) y las descripciones de las cartas a 155 caracteres como mucho.

**Lo que queda, por orden:**
1. Search Console: pedir la indexación de las páginas clave, unas 10 al día ([§4](#4-plan-de-indexación)) → [A1](#a1).
2. Bing Webmaster Tools → [A2](#a2). El aviso por IndexNow ya está hecho (23-12-2026).
3. Medir el rendimiento con PageSpeed Insights ([A14](#a14)) y comprobar la vista previa de una carta en Facebook y LinkedIn ([A12](#a12)).
4. A las 4–6 semanas: cuántas cartas ha indexado Google ([A8](#a8)).

---

## 1. Resumen por áreas

| Área | Estado | En pocas palabras |
|---|---|---|
| Rastreo (`robots.txt`, códigos HTTP, redirecciones) | ✅ | Todo responde lo que debe; las variantes de URL redirigen con 308 o dan 404 |
| Canonical | ✅ | 486 de 486 páginas con canonical propio, absoluto y que responde 200 |
| hreflang | ✅ | Recíproco y sin errores; con `pt` genérico desde el 22-12-2026 ([A5](#a5)) |
| Sitemap | ✅ | 485 URL; coinciden con las páginas indexables |
| Datos estructurados | ✅ | Todo se lee sin errores; `WebSite` en la raíz y detalles corregidos el 22-12-2026 ([A4](#a4), [A9](#a9), [A10](#a10)) |
| Enlazado interno | ✅ | Cero enlaces rotos, cero páginas huérfanas; la que menos recibe tiene 7 enlaces |
| Indexación en Google y Bing | ⚠️ | Sitemap reenviado el 22-12-2026; falta pedir la indexación ([M9](TAREAS-MANUALES.md#m9)) y dar de alta Bing ([M28](TAREAS-MANUALES.md#m28)) |
| Canibalización con la app | ✅ | Resuelto y publicado el 22-12-2026 ([A3](#a3)) |
| Contenido de plantilla | ⚠️ | Las 390 cartas tienen ~190 palabras propias cada una: vigilar en Search Console ([A8](#a8)) |
| Rendimiento | ❔ | Sin medir con datos reales; el peso de JavaScript es alto para páginas de texto ([A14](#a14)) |
| Experiencia en móvil | ✅ | En el blog y las cartas, la oferta es una barra abajo desde el 23-12-2026 ([A6](#a6)) |
| Imágenes y vista previa | ✅ | Imagen de 1200×675 por artículo desde el 23-12-2026 ([A7](#a7)); falta comprobar las cartas ([A12](#a12)) |

---

## 2. Lo que está bien (comprobado)

**En el build (486 páginas: 5 portadas, 5 índices del blog, 50 artículos, 5 índices de cartas, 390 cartas, 30 secundarias y la raíz):**
- **Títulos:** uno por página, ninguno pasa de 60 caracteres. Los únicos repetidos son legales con el mismo nombre en dos idiomas (`Aviso legal` en español y portugués), que el hreflang ya distingue, y la raíz `/`, igual que `/es/` (arreglado: [A4](#a4)).
- **Descripciones:** en todas las páginas. Solo una pasa de 160 caracteres (163, `/es/tarot/caballero-de-espadas/`) y dos bajan de 70 (`/en/legal-notice/` y `/pt/aviso-legal/`). Ninguna de las tres importa.
- **Canonical:** en todas, apuntando a sí misma, con la URL absoluta y la barra final. Coincide con `og:url`.
- **hreflang:** en todas, con autorreferencia y `x-default`. Cada idioma apunta a una página que existe, tiene ese `lang` y devuelve el enlace (reciprocidad comprobada en las 485 URL del sitemap).
- **Una sola H1 por página** y ningún salto de nivel en los títulos (h2 → h4).
- **JSON-LD:** 1.370 bloques (`Organization`, `WebSite`, `WebApplication`, `FAQPage`, `Blog`, `BlogPosting`, `Article`, `CollectionPage`, `BreadcrumbList`) que se leen sin errores. Las migas de pan del JSON-LD también se ven en la página.
- **Enlaces internos:** ninguno roto, ninguno sin la barra final y ninguna página huérfana. Las que menos enlaces reciben son las dos guías del 22-12-2026 (7 y 8 páginas las enlazan).
- **Imágenes:** 2.330 `<img>`, todas con `alt` (vacío en las decorativas), `width` y `height`. Ninguna rota. Las de debajo de la pantalla llevan `loading="lazy"`.
- **Sitemap:** 485 URL, todas existen, son indexables y son su propia canonical. Faltaba la raíz `/` (arreglado: [A11](#a11)). `lastmod` solo donde la fecha es real.
- **El contenido está en el HTML:** los buscadores y asistentes que no ejecutan JavaScript lo leen todo. Las portadas tienen ~1.220 palabras; los artículos, de 980 a 2.900; las cartas, ~360.

**En producción (22-12-2026):**

| Prueba | Resultado |
|---|---|
| `http://` → `https://` | 308 ✅ |
| `www.` → dominio sin `www` | 308 ✅ |
| URL sin barra final (`/es`, `/es/tarot/la-estrella`) | 308 a la versión con barra ✅ |
| `/es/index.html`, mayúsculas (`/ES/`) | 404: no hay URL duplicadas ✅ |
| Página que no existe | 404 de verdad, con `noindex` ✅ |
| URL con `?utm_…` | 200 con la canonical sin parámetros ✅ |
| Herramientas antiguas (`/es/carta-del-dia/`…) | 308 a la portada de su idioma ✅ |
| Cartas antiguas de la app (`app.mistiquetarot.com/es/tarot/…`) | 301 a la misma ruta en `mistiquetarot.com` ✅ |
| `robots.txt`, `sitemap.xml`, `llms.txt`, clave de IndexNow | 200 con su tipo de contenido. `llms*.txt` con `X-Robots-Tag: noindex` ✅ |
| `/admin/` | Bloqueada en `robots.txt` y con `X-Robots-Tag: noindex, nofollow` ✅ |
| Compresión | Brotli en HTML, CSS y JS ✅ |
| Caché | HTML servido desde la CDN (`X-Vercel-Cache: HIT`) y revalidado en cada despliegue; `/_next/static/` con caché de un año (`immutable`) ✅ |
| Seguridad | HSTS (2 años), `nosniff`, `X-Frame-Options`, `Referrer-Policy` y `Permissions-Policy` ✅ |
| Tiempo de respuesta | 0,15–0,45 s por página desde aquí ✅ |

---

## 3. Hallazgos

🔴 Alta: frena la indexación o le quita tráfico a la web · 🟠 Media: vale la pena hacerlo pronto · 🟢 Baja: cuando haya un rato · ✅ Hecho (22 y 23-12-2026)

| ID | | Qué | Quién | Tiempo |
|---|---|---|---|---|
| [A1](#a1) | 🔴 | Search Console sin terminar: indexación sin pedir (sitemap ✅) | Tú | 10 min/día |
| [A2](#a2) | 🔴 | Bing sin alta e IndexNow sin las URL nuevas | Tú | 10 min |
| [A3](#a3) | ✅ | Las guías de la app compiten con el blog | Hecho en la app | — |
| [A4](#a4) | ✅ | La raíz `/`: redirección por JavaScript, título repetido y sin `WebSite` | Yo | 30 min |
| [A5](#a5) | ✅ | hreflang solo `pt-BR`: Portugal puede recibir la versión en español | Yo | 30 min |
| [A6](#a6) | ✅ | La ventana de la oferta tapa la página en el móvil | Decisión tuya + yo | 1 h |
| [A7](#a7) | ✅ | Sin imágenes grandes por artículo (Discover y vista previa) | Yo (W30) | 2 h |
| [A8](#a8) | 🟠 | Las 390 cartas son de plantilla: vigilar si Google las indexa | Tú (vigilar) | — |
| [A9](#a9) | ✅ | `Article` de las cartas sin `datePublished` | Yo | 5 min |
| [A10](#a10) | ✅ | `about` de los artículos dice la carta de portada, no el tema | Yo | 5 min |
| [A11](#a11) | ✅ | Sitemap sin `x-default` ni la raíz | Yo | 15 min |
| [A12](#a12) | ✅ | `og:locale` con formato incompleto e imagen WebP en las cartas | Yo | 30 min |
| [A13](#a13) | ✅ | Los `.txt` internos de Next se sirven sin `noindex` | Yo | 10 min |
| [A14](#a14) | 🟢 | Rendimiento sin medir y ~180 KB de JavaScript por página | Tú (medir) + yo | 30 min |
| [A15](#a15) | ✅ | La portada de la app es indexable y compite por la marca | Decisión tuya + app | 10 min |

### A1
**🔴 Search Console sin terminar** ([M9](TAREAS-MANUALES.md#m9))
- **Estado:** ✅ sitemap reenviado el 22-12-2026 (485 URL; 486 con la raíz cuando se publique [A11](#a11)). Falta pedir la indexación.
- **Qué pasa:** no se ha pedido la indexación de ninguna página clave. Sin Search Console no hay forma de saber qué ha indexado Google ni por qué excluye algo.
- **Cómo se arregla:** el paso a paso está en [§4](#4-plan-de-indexación).
- **Comprobar:** en *Sitemaps*, `sitemap.xml` con estado «Correcto» y 485 URL descubiertas.

### A2
**🔴 Bing sin alta e IndexNow sin las URL nuevas** ([M28](TAREAS-MANUALES.md#m28))
- **Qué pasa:** Bing alimenta a Copilot, a DuckDuckGo y a la búsqueda de ChatGPT. El aviso por IndexNow del 19-12-2026 llevó 439 URL; desde entonces se han publicado unas 46 más (las traducciones del blog, sus índices y las dos guías del 22-12-2026), y los textos legales cambiaron el 21-12-2026.
- **Cómo se arregla:**
  1. [Bing Webmaster Tools](https://www.bing.com/webmasters) → *Importar desde Google Search Console*. Así se traen la verificación y los sitemaps.
  2. ✅ **Hecho el 23-12-2026**, con todo ya publicado: `npm run indexnow -- --since=2026-12-19` (67 URL: 42 artículos, 5 índices del blog y 20 páginas legales) y la raíz `/` aparte. Las dos respuestas, `200 OK`. Lo que sigue es lo que hizo ese comando: Envía las URL del sitemap con fecha desde ese día (artículos, índices del blog y textos legales), no las cartas, que no han cambiado.
- **Comprobar:** la respuesta es `200` o `202`; a los pocos días, `site:mistiquetarot.com` en bing.com devuelve páginas.

### A3
**✅ Las guías de la app compiten con el blog** (decidido el 22-12-2026: [ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md) §3)
- **Hecho y publicado el 22-12-2026 (repo `arcana`, `ee3f988`):**
  - `vercel.json`: 301 de las 10 guías que chocaban (sí o no y pasado, presente, futuro, en 5 idiomas, con y sin barra final) a su artículo del blog. Los 10 destinos existen.
  - `scripts/build-seo.ts`: las otras 110 guías llevan `noindex, follow`. El sitemap va vacío (el archivo se mantiene porque está enviado en Search Console) y `robots.txt` ya no lo anuncia, pero sigue dejando entrar a todo, para que Google lea el `noindex`.
  - `docs/puesta-en-marcha.md` y `docs/metricas.md`, al día. Test de SEO de la app: 13 de 13 en verde.
  - Los enlaces entre guías de la app que apuntan a las redirigidas no se han cambiado: pasan por el 301 y llegan al blog, y como esas páginas llevan `noindex`, a Google le da igual.
  - Google sacará las guías del índice a medida que vuelva a pasar por ellas: de días a semanas.
- **Qué pasaba:** `app.mistiquetarot.com` tenía 120 guías indexables (24 por idioma) en su sitemap. Dos chocaban con artículos publicados:

  | Página de la app | Artículo del blog | Choque |
  |---|---|---|
  | `/es/tarot-si-o-no/`: *«Tarot sí o no: qué responde cada una de las 78 cartas \| Mistique Tarot»* | [`/es/blog/tarot-si-o-no/`](https://mistiquetarot.com/es/blog/tarot-si-o-no/), cuya H1 es la misma frase | Mismo título y misma búsqueda |
  | `/es/tiradas/pasado-presente-futuro/`: *«Pasado, presente, futuro: cómo hacer esta tirada de tarot»* | [`/es/blog/tirada-tres-cartas/`](https://mistiquetarot.com/es/blog/tirada-tres-cartas/): *«Tirada de tres cartas: pasado, presente y futuro»* | Misma búsqueda |

  Lo mismo pasaba en los otros 4 idiomas. Cuando dos páginas de la misma marca persiguen una búsqueda, Google suele enseñar una y esconder la otra, y no siempre elige la mejor. La del blog es más completa: unas 1.570 palabras en el sí o no, frente a unas 480 en la app.
- **Para más adelante:** cuando el blog escriba uno de los temas que aún cubren las guías (semanas 3, 5, 6, 8 y 9 del calendario), conviene redirigir a ese artículo la guía de la app sobre lo mismo, como estas 10. Como ya no se indexan, su hreflang (`pt` y `x-default` en inglés) da igual.
- **Comprobado en producción el 22-12-2026:** `curl -sI https://app.mistiquetarot.com/es/tarot-si-o-no/` devuelve `301` con `location: https://mistiquetarot.com/es/blog/tarot-si-o-no/`.

### A4
**✅ La raíz `/`: redirección por JavaScript, título repetido y sin `WebSite`**
- **Hecho:** la raíz se titula «Mistique Tarot — Elige tu idioma · Choose your language» y tiene su propia descripción. Lleva `Organization` y `WebSite` (`websiteNode()` en `src/lib/jsonld.ts`), y las 5 portadas declaran ese mismo `WebSite`, con `url` en la raíz. Queda el paso 4: mirar en Search Console qué hace Google con `/`.
- **Qué pasa:**
  - `/` es el `x-default` de la portada y su propia canonical, pero un script la manda a `/es/`, `/en/`… según el idioma del navegador. Googlebot ejecuta JavaScript, así que puede tomarla como una redirección hacia la versión de su navegador, que no controlamos. Las señales quedan mezcladas: canonical a sí misma y, a la vez, redirección.
  - Tiene el mismo título y la misma descripción que `/es/`.
  - No lleva datos estructurados. Google saca el **nombre del sitio** que enseña en los resultados («Mistique Tarot» encima de la URL) de los datos `WebSite` de la raíz del dominio, no de `/es/`. Además, las 5 portadas declaran un `WebSite` con el mismo `@id` pero cada una con su `url` (`/es/`, `/en/`…), así que se contradicen.
- **Cómo se arregla:**
  1. `src/app/(root)/layout.tsx`: un título y una descripción propios para `/`, neutros (la marca y los 5 idiomas), para que no repita a `/es/`.
  2. `src/app/(root)/page.tsx`: JSON-LD con `Organization` y `WebSite` (`name: "Mistique Tarot"`, `url: "https://mistiquetarot.com/"` y, si se quiere, `alternateName`).
  3. `src/app/[lang]/page.tsx:72`: el `url` del `WebSite` pasa a ser `https://mistiquetarot.com/` en los 5 idiomas, igual en todos.
  4. Cuando Google haya pasado ([A1](#a1)), inspeccionar `https://mistiquetarot.com/` en Search Console y mirar si la trata como redirección y qué canonical elige. Si dice «Página con redirección», se puede apuntar el `x-default` de la portada a `/es/`, como ya hacen el blog y las cartas.
- **Comprobar:** la [prueba de resultados enriquecidos](https://search.google.com/test/rich-results) de `https://mistiquetarot.com/` detecta el `WebSite`.

### A5
**✅ hreflang solo `pt-BR`: Portugal puede recibir la versión en español**
- **Hecho:** `hreflangs()` y `hreflangCodes` en `src/i18n/config.ts`, usados en todas las páginas y en el sitemap. Cada página en portugués sale como `pt-BR` y como `pt`.
- **Qué pasa:** las páginas en portugués solo se anuncian como `pt-BR`. Quien busca en portugués desde Portugal (o con el navegador en `pt` a secas) no encaja en ningún idioma del grupo, y Google puede enseñarle el `x-default`, que es la versión en español.
- **Cómo se arregla:** anunciar cada página portuguesa también como `pt`, con la misma URL; Google permite varios códigos para una URL. Lo más limpio es una función en `src/i18n/config.ts` que devuelva `["pt-BR", "pt"]` para el portugués, usada en todos los sitios donde se monta el hreflang: los dos layouts, `[page]/page.tsx`, `blog/page.tsx`, `blog/[slug]/page.tsx`, `languagesFor` en `src/components/MeaningsRoute.tsx` y `src/app/sitemap.ts`. `<html lang>` sigue siendo `pt-BR`.
- **Comprobar:** `curl -s https://mistiquetarot.com/es/ | grep -o 'hrefLang="pt[^"]*"'` da `pt-BR` y `pt`.

### A6
**✅ La ventana de la oferta tapa la página en el móvil**
- **Hecho el 23-12-2026:** en el móvil (hasta 639 px), en el blog y las cartas, la oferta es una barra fija abajo: el título, el botón, las condiciones y la ✕. Ocupa una quinta parte de la pantalla, no se lleva el foco y no tapa el texto. En la portada y en el ordenador sigue la ventana. `offer_view` y `offer_dismiss` llevan `format` (`modal` o `bar`) para comparar las dos.
- **Qué pasa:** `LaunchOffer` abre una ventana modal (`showModal()`) a los 12 s o al bajar el 45 % de la página, en la portada, el blog y las cartas. Las cartas y el blog son por donde entra la gente desde Google. Google desaconseja en móvil las ventanas que tapan el contenido «mientras se lee la página», y las cuenta en la experiencia de página. Googlebot no la ve (solo sale si ya se aceptaron las cookies), así que no afecta al rastreo: afecta a quien llega desde el buscador y a si se queda.
- **Cómo se arregla (elige):**
  - En el móvil, en el blog y las cartas, cambiar la ventana por una barra fija abajo que ocupe poco y no bloquee la lectura. La modal se queda en el ordenador y en la portada.
  - O sacarla solo en la portada.
- **Comprobar:** en GA4, comparar el rebote y el tiempo en las cartas antes y después; `offer_view` y `cta_click` con `location = offer` dicen si la barra convierte igual.

### A7
**✅ Sin imágenes grandes por artículo (W30)**
- **Hecho el 23-12-2026:** `npm run og` genera para cada artículo `public/og/blog/<idioma>/<slug>.jpg`, de 1200×675, con la carta de portada y el `metaTitle` (50 imágenes, 3,3 MB). Va en `og:image`, `twitter:image` y como primera `image` del `BlogPosting`. Se generó una sola proporción, la 16:9; las de 4:3 y 1:1 triplicarían el peso del repo para poco. Si falta la de un artículo nuevo, la página usa la de la portada. Al publicar un artículo hay que lanzar `npm run og` (está en la plantilla de [ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md) §6).
- **Qué pasa:** el `image` del JSON-LD de cada artículo es la carta de portada, de 300×517 px. Los 50 artículos comparten la `og:image` de la portada. Google Discover, que en tarot mueve mucho tráfico, solo enseña imágenes grandes cuando miden al menos 1.200 px de ancho (el permiso `max-image-preview:large` ya está puesto). Para los artículos, Google recomienda varias proporciones (16:9, 4:3 y 1:1).
- **Cómo se arregla:** ampliar `scripts/og-images.tsx` para generar una imagen de 1.200×675 por artículo (la carta y el titular) y usarla en `og:image`, `twitter:image` y el `image` del `BlogPosting`, mejor como lista con las tres proporciones. Es W30 de [ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md) §7.
- **Comprobar:** en Search Console, *Rendimiento → Discover* (aparece cuando hay datos).

### A8
**🟠 Las 390 cartas son de plantilla: vigilar si Google las indexa**
- **Qué pasa:** cada carta tiene unas 362 palabras visibles, de las que unas 190 son suyas (52 %). El resto se repite en todas: menú, títulos de sección, fecha y enlaces. No es un error. Pero en un dominio nuevo y sin enlaces de fuera, Google suele dejar parte de un grupo grande de páginas parecidas en «Descubierta» o «Rastreada: actualmente sin indexar».
- **Cómo se arregla:** de momento, nada; primero hay que ver los datos.
  1. A las 4–6 semanas de [A1](#a1), *Indexación de páginas* filtrado por el sitemap: ¿cuántas cartas están indexadas?
  2. Si muchas no lo están, ampliar primero los 22 arcanos mayores (los más buscados). Los textos salen de la app (`npm run sync:cards`), así que se escriben allí: por ejemplo, preguntas frecuentes de cada carta o cómo se lee en cada tirada.
  3. No crear más páginas de plantilla (por ejemplo, «carta + tema») hasta que estas estén indexadas.

### A9
**✅ `Article` de las cartas sin `datePublished`**
- **Hecho:** `MEANINGS_PUBLISHED` (16-12-2026) en `src/content/meanings/index.ts`, en `datePublished` y en `article:published_time`.
- **Qué pasa:** el JSON-LD de las 390 cartas tiene `dateModified` pero no `datePublished`. Google lo recomienda (no es obligatorio).
- **Cómo se arregla:** `src/components/MeaningsRoute.tsx:174`: añadir `datePublished`, con la fecha en que se publicaron los textos en la app o, si no se sabe, el 16-12-2026, cuando pasaron a esta web. Lo mismo en `openGraph.publishedTime`.

### A10
**✅ `about` de los artículos dice la carta de portada, no el tema**
- **Hecho:** quitado.
- **Qué pasa:** `src/app/[lang]/blog/[slug]/page.tsx:87` pone en `about` el nombre de la carta de portada. Así, «Tarot sí o no» dice ser sobre *La Justicia* y «Tarot para principiantes», sobre *El Hierofante*. Los buscadores y asistentes leen `about` como el tema de la página.
- **Cómo se arregla:** quitar `about`. Si se quiere dejar algo, poner el tema real (la búsqueda principal, `keywords[0]`).

### A11
**✅ Sitemap sin `x-default` ni la raíz**
- **Hecho:** el sitemap lleva los mismos hreflang que el HTML (con `x-default` y `pt`) y la raíz `/`: 486 URL.
- **Qué pasa:** el HTML de cada página lleva `x-default`; el sitemap no. Y `/`, que es indexable y su propia canonical, no está en el sitemap. Google junta las dos fuentes, así que no rompe nada, pero lo recomendable es que digan lo mismo.
- **Cómo se arregla:** en `src/app/sitemap.ts`, añadir `"x-default"` a cada `alternates.languages` con los mismos valores que el HTML. Añadir `/` al sitemap solo si se mantiene como `x-default` de la portada ([A4](#a4)).

### A12
**✅ `og:locale` con formato incompleto** · 🟢 imagen WebP en las cartas
- **Hecho:** `ogLocale` en `src/i18n/config.ts` (`es_ES`, `en_US`, `pt_BR`, `fr_FR`, `it_IT`), en todas las páginas. Queda comprobar la imagen de las cartas en los depuradores (abajo).
- **Qué pasa:**
  - Open Graph espera `idioma_PAÍS` (`es_ES`), pero se envía `es`, `en`, `fr` e `it` (solo `pt_BR` está bien). Facebook ignora los que no reconoce.
  - La `og:image` de las cartas es un WebP vertical de 420×728, con `twitter:card` `summary`. En X se ve bien. En Facebook, LinkedIn y WhatsApp la vista previa puede salir recortada o sin imagen: no todos tratan igual el WebP y los formatos verticales.
- **Cómo se arregla:** una función `ogLocale()` (`es_ES`, `en_US`, `pt_BR`, `fr_FR`, `it_IT`) en los 8 sitios que hoy ponen el `locale` de Open Graph (los `htmlLang[lang].replace("-", "_")` y el `htmlLang.es` de `src/app/(root)/layout.tsx`). Para las cartas, comprobar primero con el [depurador de Facebook](https://developers.facebook.com/tools/debug/) y el [Post Inspector de LinkedIn](https://www.linkedin.com/post-inspector/). Si no se ven bien, generar PNG de 1.200×630 con el mismo script que [A7](#a7).

### A13
**✅ Los `.txt` internos de Next se sirven sin `noindex`**
- **Hecho:** las dos reglas, en `vercel.json`. Probadas con el mismo motor de rutas que usa Vercel (`path-to-regexp` 6.1): cubren los `index.txt` y los `__next.*` y no tocan las páginas, `robots.txt`, `llms*.txt` ni la clave de IndexNow.
- **Qué pasa:** el export publica para cada página un archivo con los datos de React (`/es/index.txt`, `__next.*.txt`), que responde 200 como `text/plain`. Ninguna página lo enlaza (la web usa `<a>` y no `next/link`, que es lo que los pide), así que es difícil que un buscador lo encuentre. Si lo encuentra, puede indexar texto duplicado.
- **Cómo se arregla:** dos reglas en `vercel.json`, junto a las de `llms.txt`:
  ```json
  { "source": "/(.*)index.txt", "headers": [{ "key": "X-Robots-Tag", "value": "noindex" }] },
  { "source": "/(.*)__next(.*)", "headers": [{ "key": "X-Robots-Tag", "value": "noindex" }] }
  ```
- **Comprobar:** `curl -sI https://mistiquetarot.com/es/index.txt` lleva `X-Robots-Tag: noindex`, y `curl -sI https://mistiquetarot.com/es/` no lo lleva.

### A14
**🟢 Rendimiento sin medir y ~180 KB de JavaScript por página**
- **Qué pasa:**
  - Cada página carga 8 o 9 archivos de JavaScript: unos 570 KB sin comprimir y unos 180 KB comprimidos. Casi todo es React y Next, más 15 componentes de cliente (cookies, analítica, oferta, menú de idioma, efectos…). Es mucho para una carta de 400 palabras.
  - El HTML de la portada pesa 294 KB (51 KB comprimido), de los que 171 KB son los datos de React que Next mete en la página.
  - Lighthouse no pudo abrir el navegador en este equipo, y no hay datos reales de Chrome (CrUX) hasta que haya tráfico. Así que no se sabe si las Core Web Vitals están bien.
  - En la portada, las dos cartas de la cabecera se cargan enseguida pero sin `fetchPriority="high"`; las cartas y los artículos sí lo llevan en su imagen principal.
- **Cómo se arregla:**
  1. Tú: [PageSpeed Insights](https://pagespeed.web.dev/) en móvil para `/es/`, `/es/tarot/la-estrella/` y `/es/blog/tarot-si-o-no/`. Pásame las cifras de LCP, INP (o TBT) y CLS.
  2. Yo, si salen mal: `fetchPriority="high"` en la imagen que sea el LCP de la portada, y quitar de las cartas y del blog los efectos de cliente que no aportan a la lectura. Es W23/W24 de [CHECKLIST-WEB.md](CHECKLIST-WEB.md).

### A15
**✅ La portada de la app es indexable y compite por la marca**
- **Hecho el 23-12-2026 (repo `arcana`):** `public/index.html`, el HTML que sirven todas las pantallas de la app, lleva `noindex, follow`. Quien busque la marca llega a la landing.
- **Qué pasa:** `app.mistiquetarot.com/` se titula «Mistique Tarot», es indexable y es su propia canonical. Su HTML apenas tiene texto (8 KB; lo demás lo pinta JavaScript). Ante una búsqueda de la marca, Google puede elegir la app en lugar de la landing, que es la que explica el producto.
- **Cómo se arregla (decisión):** `noindex` en la portada y las pantallas de la app (en su repo), dejando indexables solo sus guías mientras sigan allí ([A3](#a3)). Si prefieres que la búsqueda de la marca saque dos resultados (landing y app), se puede dejar como está; en ese caso, vigila en Search Console cuál sale primero.

### Detalles que no hace falta tocar
- ✅ Las descripciones de 7 cartas pasaban de 155 caracteres (hasta 163). Desde el 23-12-2026 se quitan palabras clave del final hasta que caben (`cardDescription` en `src/components/MeaningsRoute.tsx`).
- `http://www.mistiquetarot.com` da dos saltos (`https://www` y luego el dominio): normal en Vercel y sin efecto.
- Las páginas de newsletter (~95 palabras) y contacto (~140) son cortas, pero es lo normal en ese tipo de página.
- `FAQPage` ya no da resultado enriquecido en Google: desde 2023 solo lo enseña en webs de salud y de la administración. Se deja porque lo leen los asistentes con IA. `WebApplication` tampoco lo dará sin valoraciones reales ([M20](TAREAS-MANUALES.md#m20)).
- `/admin/` está bloqueada en `robots.txt` y además lleva `noindex`. Google no ve el `noindex` de una URL bloqueada, pero como nadie la enlaza, da igual.

---

## 4. Plan de indexación

### Search Console, paso a paso ([M9](TAREAS-MANUALES.md#m9))
1. **Propiedad de tipo *Dominio*** (registro TXT en Porkbun): cubre `mistiquetarot.com`, `www` y `app` en una sola propiedad.
2. ***Sitemaps*:** ✅ `https://mistiquetarot.com/sitemap.xml`, reenviado el 22-12-2026. No hace falta volver a enviarlo: Google lo relee solo. El de la app va vacío desde [A3](#a3); puedes dejarlo enviado o quitarlo.
3. ***Inspección de URLs* → *Solicitar indexación*.** Hay un cupo de unas 10 al día. Por este orden:
   - **Día 1:** `/es/`, `/es/tarot/`, `/es/blog/`, `/es/blog/tarot-si-o-no/`, `/es/blog/carta-del-dia-tarot/`, `/es/blog/tirada-tres-cartas/`, `/es/blog/arcanos-mayores-significado/`, `/en/`, `/en/tarot/`, `/en/blog/`.
   - **Día 2:** `/pt/`, `/fr/`, `/it/`, `/pt/tarot/`, `/fr/tarot/`, `/it/tarocchi/`, `/pt/blog/`, `/fr/blog/`, `/it/blog/` y la raíz `/` (para ver qué hace Google con ella, [A4](#a4)).
   - **Días siguientes:** los artículos en español que falten y los del 22-12-2026 en los 5 idiomas.
   - **Las 390 cartas:** no hace falta pedirlas una a una. Google las encuentra desde los índices, el blog y el sitemap.
4. **Bing:** [A2](#a2).

### Qué estados son normales en *Indexación de páginas*

| Estado | Qué URL lo tendrán | ¿Hay que hacer algo? |
|---|---|---|
| Página con redirección | `http://`, `www`, URL sin barra final, herramientas antiguas, cartas antiguas de la app, las 10 guías de la app que redirigen al blog y quizá `/` | No |
| Excluida por la etiqueta «noindex» | `llms.txt`, `llms-full.txt`, la 404 y las 110 guías que quedan en la app | No |
| Bloqueada por robots.txt | `/admin/` | No |
| Página alternativa con etiqueta canónica adecuada | URL con `?utm_…` u otros parámetros | No |
| No se ha encontrado (404) | URL mal escritas o enlaces externos viejos | Solo si era una URL que existía: redirigirla |
| Descubierta o Rastreada: actualmente sin indexar | Al principio, muchas: el dominio es nuevo | Si a las 4–6 semanas siguen así muchas cartas: [A8](#a8) |
| Duplicada: Google ha elegido una canónica diferente | No debería salir ninguna | Si sale entre el blog y la app: [A3](#a3). Si sale entre idiomas: revisar el hreflang |

### A las 2–4 semanas
- ***Indexación de páginas*,** filtrado por sitemap: indexadas frente a enviadas. Lo primero que debería entrar: portadas, índices y artículos; las cartas, después.
- ***Mejoras*:** las migas de pan sin errores.
- ***Rendimiento*:** las primeras impresiones de búsquedas sin la marca ([ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md) §9).
- **Bing:** `site:mistiquetarot.com` en bing.com.

En un dominio nuevo y sin enlaces de fuera, lo normal es que la indexación completa tarde de semanas a meses. Lo que más la acelera, después de Search Console, son los enlaces externos ([ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md) §8).

---

## 5. Cómo se hizo

- **Build:** `npm run build` del commit `19b5482` y un script que recorre las 486 páginas de `out/`. Comprueba títulos, descripciones, canonical, hreflang (destino, idioma y reciprocidad), robots, H1 y niveles de título, JSON-LD (que se lea y tenga los campos que pide Google), enlaces internos, imágenes, `og:*`, el sitemap frente a las páginas, y el peso del HTML y del JavaScript. El script no está en el repo; si quieres repetir la auditoría cada mes, se puede añadir como `npm run audit:seo`.
- **Producción:** `curl` del 22-12-2026 a `mistiquetarot.com` y `app.mistiquetarot.com`, para ver códigos de respuesta, redirecciones, cabeceras, `robots.txt` y sitemaps.
- **Sin comprobar:** los datos de Search Console y Bing (no tengo acceso), las Core Web Vitals (Lighthouse no pudo abrir el navegador aquí, ver [A14](#a14)) y los enlaces externos.
