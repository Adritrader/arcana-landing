# Checklist de la web — Mistique Tarot (landing)

Auditoría del 15-12-2026 sobre el código (`main`, commit `53577c1`) y sobre producción (`www.mistiquetarot.com`).
Los marcados con ✅ ya están hechos.
Cada punto dice qué pasa, dónde y cómo se arregla. Las tareas que tienes que hacer tú están en
[TAREAS-MANUALES.md](TAREAS-MANUALES.md) (`M#`).

**Prioridad:**
- 🔴 crítico: SEO, vista previa al compartir o lo que paga el usuario
- 🟠 alta
- 🟡 media
- ⚪ baja

**Tipo:**
- **Falta:** no existe
- **Sobra:** se puede quitar
- **Cambiar:** está mal o desfasado
- **Optimizar:** funciona, pero puede ir mejor

Para que los haga yo, dime por ejemplo «haz W1–W9». Los que dependen de una `M#` esperan a tu decisión.

## Resumen

| ID | Prioridad | Tipo | Qué | Depende de |
|---|---|---|---|---|
| ✅ W1 | 🔴 | Cambiar | La canonical, los hreflang y el sitemap apuntan a un dominio que redirige | M1 |
| ✅ W2 | 🔴 | Cambiar | La imagen OG pasa por 2 redirecciones y se sirve como `application/octet-stream` | — |
| ✅ W3 | 🔴 | Cambiar | Precios en USD y BRL, pero Stripe cobra en una sola moneda | M5, M6 |
| ✅ W4 | 🟠 | Falta | `vercel.json` con cabeceras de seguridad y caché | — |
| ✅ W5 | 🟠 | Sobra | `public/decks/`: 29 MB publicados que no usa ninguna página | — |
| ✅ W6 | 🟠 | Falta | La raíz `/` no tiene descripción ni imagen al compartir | — |
| ✅ W7 | 🟠 | Falta | Las subpáginas (legal, newsletter, contacto) no tienen `og:image` | — |
| ✅ W8 | 🟠 | Falta | La página 404 es la de Next por defecto: en inglés, sin estilos y sin enlaces | — |
| ✅ W9 | 🟠 | Cambiar | PostHog se carga sin pedir consentimiento (si se activa su clave) | — |
| W10 | 🟡 | Falta | Protección antispam de la newsletter | — |
| W11 | 🟡 | Cambiar | La política de privacidad no nombra la herramienta de newsletter | M16 |
| ✅ W12 | 🟡 | Cambiar | README desfasado | — |
| ✅ W13 | 🟡 | Cambiar | `docs/landing-page.md` (brief original) promete funciones que ya no existen | — |
| ✅ W14 | 🟡 | Sobra | `firebase.json` y `npm run deploy:web` (producción está en Vercel) | — |
| ✅ W15 | 🟡 | Sobra | Iconos sin usar: `shield` y `bell` | — |
| ✅ W16 | 🟡 | Cambiar | Textos `ogAlt` y `cardAlt` sin usar: `alt` sin traducir o vacíos | — |
| ✅ W17 | 🟡 | Optimizar | Fuentes sin precarga: el título del hero cambia de fuente al cargar | — |
| W18 | ⚪ | Optimizar | El formulario de contacto depende de tener un programa de correo | — |
| ✅ W19 | ⚪ | Falta | JSON-LD `Organization` con logo y redes (`sameAs`) | M19 |
| W20 | ⚪ | Falta | Sección de testimonios | M20 |
| W21 | ⚪ | Optimizar | Capturas reales de la app en vez de maquetas | M21 |
| W22 | ⚪ | Falta | `manifest.ts` | — |
| W23 | ⚪ | Optimizar | Medir con PageSpeed Insights tras W1–W8 | — |
| W24 | ⚪ | Falta | Core Web Vitals reales (Speed Insights) | — |
| ✅ W25 | ⚪ | Optimizar | Los significados de las cartas viven en el subdominio de la app | M27 |
| W26 | ⚪ | Falta | Prueba automática antes de cada deploy | — |
| W27 | 🟠 | Cambiar | «Saca tu carta gratis» lleva a un registro antes de ver la carta (hecho en la app, falta publicarlo) | tú: desplegar funciones y subir la app |
| ✅ W28 | 🟡 | Optimizar | Ritual, Hábitos y Diario cuentan casi lo mismo; la carta que gira sale 3 veces | decisión |
| W29 | ⚪ | Optimizar | El HTML de la portada pesa 284 KB (47 KB comprimido) | — |
| ✅ W30 | 🟡 | Falta | Los artículos del blog comparten la imagen para compartir de la portada | — |
| ✅ W31 | 🟡 | Falta | Las páginas de significados no enlazan a las guías del blog | — |
| ✅ W32 | 🟠 | Falta | La web no está preparada para buscadores y asistentes con IA | M28 |
| W33 | 🟡 | Falta | Página «Sobre Mistique» y quién escribe los textos | M31 |
| ✅ W34 | 🟠 | Falta | La portada no enseña el blog ni los significados, y el blog tiene pocas guías | — |
| ✅ W35 | 🟠 | Falta | El blog solo existe en español | — |
| ✅ W36 | 🟠 | Falta | Analítica compartida con la app y panel de métricas en `/admin/` | M32, M33 |
| ✅ W37 | 🟠 | Falta | Oferta de inauguración y panel de administración completo (usuarios, dinero, avisos) | M33, M34 |

---

## 🔴 Crítico

### W1 · La canonical apunta a un dominio que redirige — Cambiar
- [x] **Hecho con M1 (opción A), sin tocar código: canonical, hreflang, sitemap y og:image responden 200.** **Qué pasa:** `https://mistiquetarot.com/es/` responde con 308 a `https://www.mistiquetarot.com/es/`. Pero el HTML publicado declara como canonical, hreflang, `og:url`, sitemap y `robots.txt` las URL **sin** `www`. Google recibe una canonical que redirige y tiene que adivinar cuál es la buena.
- **Arreglo:**
  - Con la opción A de M1 (sin `www` como principal), no hay que tocar código.
  - Con la opción B (`www`): cambiar el valor por defecto de `site.url` en `src/config/site.ts` y `.env.example` a `https://www.mistiquetarot.com`, o definir `NEXT_PUBLIC_SITE_URL` en Vercel.
- **Comprobar:** `curl -s https://<dominio>/es/ | grep canonical` debe dar la misma URL que responde 200.

### W2 · La imagen para compartir no se sirve como imagen — Cambiar
- [x] **Hecho: PNG estáticos en `public/og/` (`npm run og`).** **Qué pasa:** la `og:image` de `/es/` hace este recorrido:
  1. `mistiquetarot.com/es/opengraph-image?…` → 308
  2. `www…/es/opengraph-image?…` → 308 (barra final)
  3. `/es/opengraph-image/?…` → 200 con `Content-Type: application/octet-stream` (142 KB)

  WhatsApp, Facebook o LinkedIn pueden no mostrar la vista previa. El export estático genera el archivo sin extensión. `firebase.json` le ponía `image/png`, pero Vercel no lee ese archivo.
- **Arreglo (recomendado):** generar en el build un PNG estático por idioma (`public/og/<lang>.png`, mismo diseño que `src/app/[lang]/opengraph-image.tsx`) y enlazarlo en `openGraph.images`. Los archivos con extensión no sufren la redirección de la barra final y Vercel los sirve como `image/png`.
- **Comprobar:** en el depurador de Facebook (Sharing Debugger) o en opengraph.xyz, con `/es/` y con una subpágina.

### W3 · La moneda no coincide con la que cobra Stripe — Cambiar (espera a M6)
- [x] **Hecho: euros en todos los idiomas, con el formato de cada uno. Los importes siguen siendo de ejemplo hasta M5.** **Qué pasa:** `currencyByLocale` en `src/config/pricing.ts` pone USD en inglés y BRL en portugués. La app solo tiene un precio de Stripe por plan, en una moneda (`functions/src/billing.ts` lee `price.currency`).
- **Arreglo (opción A de M6):** la moneda de Stripe en todos los idiomas, con el formato numérico de cada idioma. Además, poner los precios reales de M5.

---

## 🟠 Alta

### W4 · Cabeceras de seguridad y caché en Vercel — Falta
- [x] **Hecho: `vercel.json`.** **Qué pasa:** producción solo envía `Strict-Transport-Security`. Las imágenes (`/cards/*.webp`, 106 en la portada) van con `max-age=0, must-revalidate`, así que cada visita vuelve a preguntar por todas.
- **Arreglo:** crear `vercel.json` con:
  - **Para todo:**
    - `X-Content-Type-Options: nosniff`
    - `Referrer-Policy: strict-origin-when-cross-origin`
    - `X-Frame-Options: DENY`
    - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - **Caché:** `/cards/*`, `/icon.svg` y `/apple-touch-icon.png` con `Cache-Control: public, max-age=2592000` (30 días; no llevan hash, así que no `immutable`).
  - **Admin:** `/admin/*` con `X-Robots-Tag: noindex`.
  - **Más adelante:** una CSP, primero en modo `Report-Only`, porque GTM carga scripts de terceros.

### W5 · `public/decks/` pesa 29 MB y no se usa — Sobra
- [x] **Hecho: movido a `assets/decks/`.** **Qué pasa:** son los escaneos completos de las 4 barajas históricas (319 archivos). Solo sirven de origen para `npm run cards:landing`, que genera las miniaturas de `public/cards/` (2,5 MB). Ninguna página los carga, pero se publican: el despliegue pesa 42 MB en vez de unos 13.
- **Arreglo:**
  - Mover la carpeta a `assets/decks/` (fuera de `public/`).
  - Cambiar la ruta en `scripts/landing-cards.ts`.
  - Actualizar los comentarios de `src/config/content.ts`.

### W6 · La raíz `/` no tiene descripción ni vista previa — Falta
- [x] **Hecho.** **Qué pasa:** `mistiquetarot.com` es lo que más se va a compartir. Su HTML solo tiene `<title>Mistique Tarot</title>`: ni `description`, ni `og:*`, ni `twitter:*`. Se comparte como un enlace pelado.
- **Arreglo:** en `src/app/(root)/layout.tsx`, añadir `description`, `openGraph` (título, descripción, URL e imagen de W2) y `twitter`.

### W7 · Las subpáginas no tienen imagen al compartir — Falta
- [x] **Hecho.** **Qué pasa:** `src/app/[lang]/[page]/page.tsx` define su propio `openGraph` sin `images`. En Next, el `openGraph` del hijo sustituye entero al del padre, así que términos, privacidad, cookies, aviso legal, newsletter y contacto se comparten sin imagen.
- **Arreglo:** añadir `images` con la imagen del idioma (W2).

### W8 · Página 404 propia — Falta
- [x] **Hecho: `app/global-not-found.tsx`.** **Qué pasa:** `out/404.html` es la página por defecto de Next («404: This page could not be found.»): en inglés, sin estilos y sin enlaces. Además, enlaces viejos como `/es/tarot/` (que ahora vive en la app) caen ahí.
- **Arreglo:** hay tres raíces de layout (`(root)`, `[lang]` y `admin`), así que hace falta `app/global-not-found.tsx`. Es experimental: hay que activarlo con `experimental.globalNotFound` (ver `node_modules/next/dist/docs/app/api-reference/file-conventions/not-found.md`) y comprobar que funciona con `output: "export"`.
- **Contenido:**
  - estilo de la marca
  - mensaje corto en los 5 idiomas
  - enlaces a `/es/`, `/en/`…
  - enlace a los significados de la app

### W9 · PostHog sin consentimiento — Cambiar
- [x] **Hecho.** **Qué pasa:** `src/components/Analytics.tsx` inicia PostHog en cuanto existe `NEXT_PUBLIC_POSTHOG_KEY`, sin mirar la cookie `mistique_consent`. La política de cookies lo clasifica como analítica. Hoy no está activo en producción (la clave no está en Vercel), pero lo estaría en cuanto se añada.
- **Arreglo:**
  - Iniciar PostHog solo si `readConsent()?.a` es `true`, y escuchar el cambio de consentimiento para iniciarlo más tarde.
  - Al revocar el consentimiento, llamar a `posthog.opt_out_capturing()`.
  - Archivos: `src/lib/consent.ts` y `Analytics.tsx`.

---

## 🟡 Media

### W10 · Antispam de la newsletter — Falta
- [ ] **Qué pasa:** la regla de Firestore valida la forma del documento, pero cualquiera puede crear miles de altas con un script; el campo trampa (honeypot) solo frena a los bots simples.
- **Arreglo (recomendado):** una Cloud Function `subscribe` en la app (que ya tiene functions) con límite por IP y deduplicación por email. La landing llamaría a esa función en vez de escribir en Firestore.
- **Alternativa:** Firebase App Check. Pero exigirlo en Firestore afecta también a la app, que tendría que integrarlo antes.

### W11 · La política de privacidad no nombra la herramienta de envío — Cambiar (espera a M16)
- [ ] Cuando elijas herramienta, añadirla como encargado del tratamiento (y la transferencia internacional, si la hay) en `src/content/legal/*.ts` (5 idiomas), y actualizar `legalUpdated`.
- Lo mismo con lo que decidas en M7 y M8 sobre GA4.

### W12 · README desfasado — Cambiar
- [x] **Hecho.** **Líneas que ya no son ciertas:**
  - **l.16:** `deploy:web` (Firebase) como despliegue. Producción es Vercel, que despliega solo al hacer push a `main`.
  - **l.51:** demo de «mantener pulsada»; ahora se revela con un toque (`RevealDemo`).
  - **l.66:** «Cartas reales: exportar con `npm run cards`…»; ya hecho.
  - **l.67:** «Capturas… diario/estadísticas»; la sección ahora es una maqueta del diario.
  - **l.115–120:** «Integración con el repo de la app» habla de Firebase Hosting.
  - **l.130–131:** la tabla del admin menciona avisos, compras, polvo y «sumar/restar polvo», que ya no existen.
- Añadir una sección «Despliegue (Vercel)» y enlazar estos dos documentos.

### W13 · El brief original promete cosas que no existen — Cambiar
- [x] **Hecho: aviso de documento histórico.** **Qué pasa:** `docs/landing-page.md` (331 líneas) habla de App Store y Google Play, «mantén pulsada» con campana, escudos lunares, misiones, logros, polvo de estrellas y «Sin registro». Si alguien (o una IA) lo toma como referencia, volverán a la web.
- **Arreglo:** aviso al principio («documento histórico; la fuente de verdad son los diccionarios y la app») o actualizarlo.

### W14 · Restos de Firebase Hosting — Sobra
- [x] **Hecho: borrados (siguen en el historial de git).** **Qué pasa:** `firebase.json`, el script `deploy:web` de `package.json` y el comentario de `next.config.ts` («se despliega en Firebase Hosting») describen un despliegue que no se usa.
- **Arreglo:** borrarlos, o dejarlos documentados como alternativa. En los dos casos, las cabeceras útiles pasan a `vercel.json` (W4).

### W15 · Iconos sin usar — Sobra
- [x] **Hecho.** Quitar `shield` y `bell` de `src/components/Icon.tsx`: son restos de los escudos y de la campana.

### W16 · Textos alternativos sin usar — Cambiar
- [x] **Hecho: `ogAlt` se usa; `cardAlt` sobraba (los abanicos ya tienen `aria-label`).** **`meta.ogAlt`:** no se usa. El `alt` de la imagen OG está fijo en «Mistique Tarot» en `src/app/[lang]/opengraph-image.tsx`. Usar el del idioma.
- [ ] **`decks.cardAlt`:** no se usa. Las cartas de `Decks.tsx` llevan `alt=""`. Si son informativas, usar «La Estrella, baraja {deck}»; si son decorativas, borrar la clave en los 5 diccionarios.

### W17 · Precarga de fuentes — Optimizar
- [x] **Hecho: `src/styles/fonts.ts`.** **Qué pasa:** las 7 fuentes (Cinzel, Instrument Serif y Sans, vía `@fontsource`) se declaran en CSS sin precarga. El título del hero sale primero con la fuente del sistema y luego cambia, lo que puede causar saltos (CLS) y retrasar el LCP.
- **Arreglo:** `next/font/local` con los mismos `woff2`, que añade precarga y `size-adjust` automáticos (leer antes la guía en `node_modules/next/dist/docs`). Como mínimo, `<link rel="preload">` para Instrument Serif 400 y Sans 400.

---

## ⚪ Baja

### W18 · Contacto sin programa de correo — Optimizar
- [ ] **Qué pasa:** el formulario abre `mailto:`. En un ordenador sin programa de correo configurado no pasa nada (el email se ve al lado, así que no es un bloqueo).
- **Arreglo:** guardarlo en Firestore (`contact`) con una pestaña en `/admin/`, o pasar por la misma función de W10.

### W19 · Datos estructurados de la marca — Falta
- [x] **Hecho, salvo las redes: rellenar `site.social` cuando existan (M19).** Hoy solo hay `WebApplication` y `FAQPage` en `src/app/[lang]/page.tsx`. Añadir `Organization` con `logo`, `url`, `contactPoint` y `sameAs` con las redes de M19, y los iconos de redes en el pie.

### W20 · Testimonios — Falta
- [ ] Sección con reseñas reales (M20). `aggregateRating` (comentado en `page.tsx`) solo con datos verificables.

### W21 · Capturas reales — Optimizar
- [ ] Si llegan capturas por idioma (M21): sustituir las maquetas HTML del móvil del hero y del diario. Usar `webp` o `avif` con `width` y `height` para no causar saltos. Las maquetas actuales pesan menos, así que solo merece la pena si las capturas venden más.

### W22 · Manifest — Falta
- [ ] `app/manifest.ts` con nombre, iconos y `theme_color`. Valor bajo: la PWA es la app, no la landing.

### W23 · Medir rendimiento — Optimizar
- [ ] Pasar PageSpeed Insights (móvil) tras W1–W8. Objetivo: LCP < 2,5 s y CLS < 0,1.
- **Datos de hoy en `/es/`:**
  - HTML: 296 KB (39 KB con brotli)
  - JS: 8 archivos, 602 KB sin comprimir; casi todo es React y el runtime de Next, normal en este stack
  - CSS: 63 KB
  - Imágenes: 106, todas con `loading="lazy"` salvo las 2 del hero
  - Fuentes: 24 archivos (412 KB), pero el navegador solo descarga las que necesita

### W24 · Core Web Vitals reales — Falta
- [ ] Vercel Speed Insights da datos de usuarios reales. Comprobar antes cómo encaja con el banner de cookies.

### W25 · Los significados en el dominio principal — Optimizar (decisión estratégica)
- [x] **Hecho el 16-12-2026 (M27, opción A):** la landing genera las 395 páginas en `mistiquetarot.com/xx/tarot/` (`tarocchi` en italiano) con las mismas URL y textos que tenían en la app (`npm run sync:cards`), y la app redirige con un 301 sus URL antiguas. **Qué pasaba:** las páginas de significados (`app.mistiquetarot.com/xx/tarot/`), el contenido que más búsquedas puede atraer, viven en el subdominio de la app. Google trata los subdominios casi como sitios aparte.
- **Arreglo:** servirlas en `mistiquetarot.com/xx/tarot/` (rewrite en Vercel o generarlas en el build de la landing). Se enlazan desde el menú y el pie.

### W26 · Prueba automática antes de cada deploy — Falta
- [ ] Un script (o Playwright en GitHub Actions) que, para cada idioma:
  - abra la página y compruebe que no hay errores en la consola
  - compruebe que el banner de cookies acepta y rechaza
  - compruebe que los CTA van a `app.mistiquetarot.com`
  - compruebe que la canonical responde 200
- Así se evita romper producción sin darse cuenta, porque cada push a `main` despliega.

### W27 · El botón principal promete más de lo que pasa después — Cambiar (decisión)
- [ ] **Qué pasa:** «Saca tu carta gratis» (hero) y «Revelar mi carta» (CTA final) llevan a la app, que pide crear una cuenta antes de ver la carta (la FAQ lo dice: «Sí, una cuenta gratuita»). Es el punto donde más visitas se pueden perder.
- **Arreglo, una de dos:**
  - **En la app (mejor conversión):** enseñar la primera carta del día sin cuenta y pedir el registro para guardarla (racha, diario).
  - **En la landing (5 minutos):** que el botón lo diga, p. ej. «Crea tu cuenta gratis y saca tu carta».
- Medirlo antes y después con M32 (`cta_click` → altas en la app).
- **Estado (16-12-2026): hecho en la app y unido a su `main` (commit `54b9170`), sin subir a GitHub ni publicar.** En la pantalla de entrar, quien no tiene cuenta descubre su carta de hoy: nombre, palabras clave y significado. Al crear la cuenta, esa misma carta queda guardada en Hoy (racha 1). Probado de punta a punta en modo demo, en móvil y en PC.
- **Para publicarlo, en este orden:**
  1. Desplegar las funciones desde ese `main` (`npm run deploy:backend`). Si la web sale antes, la carta guardada al registrarse sería otra.
  2. Subir `main` de la app a GitHub (`git push`): Vercel publica la web.
  - No hace falta tocar Firebase Console: no usa cuentas anónimas.
- **Después de publicarlo, en la landing:** cambiar la respuesta de la FAQ `account` en los 5 idiomas: «Para ver tu carta de hoy, no; para guardarla, tu racha y tu diario, sí». Marcar este punto como hecho.

### W28 · Secciones que se repiten — Optimizar (decisión)
- [x] **Hecho el 16-12-2026: el Diario es ahora una tarjeta grande dentro de Hábitos (dos columnas y dos filas en escritorio); Planes pasa a ser el capítulo V y Dudas el VI. La carta que gira se queda en hero, ritual y CTA final.** **Qué pasa:** Ritual, Hábitos y Diario hablan de lo mismo (volver cada día), y la carta que se da la vuelta aparece en el hero, en el ritual y en el CTA final. La página es larga para lo que cuenta.
- **Arreglo propuesto:** fusionar Hábitos y Diario en una sección, y dejar la carta que gira solo en el hero y en el ritual. Mejor decidirlo con datos de scroll (`landing_section_view`, M8).

### W29 · HTML de la portada más ligero — Optimizar
- [ ] **Qué pasa:** `/es/` pesa 284 KB sin comprimir (47 KB comprimido). Next repite el contenido para React, y las ~380 estrellas del cielo van como estilos en línea (dos veces).
- **Arreglo:** pasar las estrellas a una regla CSS generada en build (o a una imagen de fondo pequeña), y revisar si se pueden precargar menos fuentes sin que el titular cambie de letra al cargar (W17).

### W30 · Imagen para compartir de cada artículo — Falta
- [x] **Hecho el 23-12-2026** (A7 de [AUDITORIA-SEO-TECNICA.md](AUDITORIA-SEO-TECNICA.md)). `npm run og` genera `public/og/blog/<idioma>/<slug>.jpg`, de 1200×675 (16:9, en JPEG: pesa la mitad), con la carta de portada y el `metaTitle`. Va en `og:image`, `twitter:image` y el `image` del `BlogPosting`. Si falta la de un artículo, la página usa la de la portada. **Qué pasaba:** los artículos del blog usan `public/og/<idioma>.png`, la misma imagen que la portada. Al compartir un artículo, la vista previa no dice de qué trata.
- **Arreglo:** ampliar `npm run og` para generar `public/og/blog/<slug>.png` (1200×630) con la carta de portada y el título, y usarla en `openGraph.images` del artículo y en el `image` del `BlogPosting`.

### W31 · Los significados enlazan al blog — Falta
- [x] **Hecho el 16-12-2026, ya en la landing** (las páginas se mudaron con W25): cada carta termina con «Aprende más» y dos guías del blog. Desde el 18-12-2026, los arcanos menores enlazan a «Los 56 arcanos menores» y «Cartas invertidas» (antes, a «Tarot sí o no» y «Tirada de tres cartas»). **Qué pasaba:** el blog enlaza a las 78 páginas de significados, pero ellas no enlazan de vuelta. Se pierde a quien llega por una carta y querría aprender más, y Google ve menos relación entre las dos webs.
- **Arreglo previsto (antes de W25, en la app):** al final de cada carta, un bloque «Aprende más» con 2–3 guías. Por ejemplo: arcanos mayores → «Los 22 arcanos mayores»; todas → «Tarot sí o no»; la carta del día → «Carta del día del tarot». Solo en los idiomas con blog.

### W32 · Buscadores y asistentes con IA — Falta
- [x] **Hecho el 17-12-2026 y publicado el 19-12-2026,** con el primer aviso por IndexNow (439 URL). Falta el alta en Bing (M28). Detalle y por qué de cada cosa en [ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md) §10. **Qué pasaba:**
  - la página de cada carta no decía en una frase qué significa y si es sí o no: había que juntarlo de varias secciones;
  - el precio mensual solo existía tras pulsar «Mensual», y los rastreadores de IA no ejecutan JavaScript;
  - fuera de la portada, el JSON-LD nombraba al autor solo con un `@id`, sin nombre;
  - la raíz `/`, sin JavaScript, solo decía «Mistique Tarot»;
  - no había `llms.txt` ni forma de avisar a Bing de las URL nuevas.
- **Arreglo:**
  - `robots.txt` con permiso explícito para los rastreadores de IA (también los de entrenamiento: decisión en M30).
  - `max-snippet:-1` y `max-image-preview:large` en las páginas públicas.
  - En cada carta, una frase «en pocas palabras» y la fecha de revisión (5 idiomas).
  - La marca en el JSON-LD de cada página; los tres planes con precio en la portada.
  - `/llms.txt` y `/<idioma>/llms-full.txt`, generados en el build y con `noindex`.
  - IndexNow: `public/<clave>.txt` y `npm run indexnow`.
- **Comprobar tras publicar:** `https://mistiquetarot.com/llms.txt` y `/es/llms-full.txt` responden 200 con `X-Robots-Tag: noindex`, y el validador de datos estructurados (validator.schema.org) no da errores en `/es/` ni en una carta.

### W33 · Página «Sobre Mistique» — Falta (espera a M31)
- [ ] **Qué pasa:** ni Google ni los asistentes pueden saber quién hay detrás de Mistique ni quién escribe los significados: solo consta el titular en el aviso legal. Para temas como el tarot, saber quién firma pesa a la hora de elegir qué fuente citar.
- **Arreglo:** con los datos de M31, una página «Sobre Mistique» en los 5 idiomas (enlazada en el pie y como `AboutPage` en el JSON-LD) y, si hay nombre, autor en los artículos (`author` de `BlogPosting`).

### W34 · Más contenido y a la vista en la portada — Falta
- [x] **Hecho el 18-12-2026.** **Qué pasaba:** el blog y los 78 significados ya estaban publicados, pero desde la portada solo se llegaba a ellos por el menú y el pie. Quien bajaba por la página no los veía, y la portada, que es la página con más autoridad, apenas les pasaba enlaces.
- **Arreglo:**
  - **Portada:** nueva sección «Aprende a leer las cartas» (capítulo VI, antes de las preguntas frecuentes) en los 5 idiomas. Desde el 19-12-2026, a petición tuya, muestra las 8 guías del blog en miniatura (carta de portada, tiempo de lectura y titular corto) en lugar de los grupos de cartas y los 22 arcanos. `src/components/Learn.tsx` y `PostMini` en `Blog.tsx`.
  - **4 guías nuevas en español:** arcanos menores, cartas invertidas, tarot para principiantes y qué preguntar al tarot (semanas 1, 2, 7 y 4 del calendario). Lo que dicen de la app está comprobado en su código: el 28 % de cartas invertidas, la regla del sí o no al revés, los temas y plazos de la consulta y la tirada de cada tema.
  - **Enlaces:** las 4 guías anteriores enlazan a las nuevas (texto y «Sigue leyendo»); el índice de significados explica cada grupo y enlaza a su guía.
- **Comprobar tras publicar:** `/es/blog/` lista 8 guías y la sección se ve en `/es/#aprende`.

### W35 · El blog en los 5 idiomas — Falta
- [x] **Hecho el 19-12-2026.** **Qué pasaba:** el blog solo existía en español; en inglés, portugués, francés e italiano no había guías, ni enlace «Blog» en el menú, ni «Aprende más» en las cartas.
- **Arreglo:**
  - Las 8 guías traducidas a los otros 4 idiomas (32 artículos), cada una con su slug en su idioma y su búsqueda principal del mercado (§4 de [ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md)). Usan los nombres de cartas, tiradas, temas y plazos de la app en cada idioma.
  - `GUIDES` (`src/content/blog/index.ts`) une las cinco versiones de cada guía: hreflang, selector de idioma y enlaces desde las cartas (que ya no dependen de los slugs en español).
  - Comprobado con un script: los 40 artículos tienen hreflang a las 5 versiones, ningún enlace roto y los nombres de las cartas coinciden con los de la app. Descripciones ≤ 155 caracteres.
- **Comprobar tras publicar:** `/en/blog/`, `/pt/blog/`, `/fr/blog/` e `/it/blog/` listan 8 guías cada uno, y el sitemap tiene 475 URL.

### W36 · Analítica compartida con la app y panel de métricas — Falta
- [x] **Hecho el 21-12-2026**, a partir de `docs/landing-analitica.md` del repo de la app. **Qué pasaba:** la landing y la app medían por separado (dos contenedores de GTM, dos propiedades de GA4), los eventos de la landing no tenían la forma de los de la app, los enlaces a la app no decían de qué página salían y el panel no tenía métricas de producto.
- **Arreglo:**
  - **GTM** (`GTM-TLF8XKCL`, el de la app) solo se carga con permiso de analítica, con `site: 'landing'` y el modo de consentimiento fijado antes (`components/GoogleTagManager.tsx`, `lib/consent.ts`).
  - **Eventos** con la forma de la app (`lib/analytics.ts`): `cta_click`, `plan_select`, `lang_switch`, `faq_open` y `card_page_view`. Fuera `landing_view` y `landing_section_view`: las vistas y el desplazamiento los mide GA4.
  - **Enlaces a la app** con `utm_medium=<botón>`, `utm_campaign=<página>`, `utm_content=<idioma>` y `utm_term=<artículo o carta>`; los `utm_*` de una campaña pasan a la app tal cual.
  - **Panel:** pestañas «Métricas» (`metricsDaily`: cifras, usuarios activos, activación, cohortes, embudo, paywall, uso, procedencia, bienvenida, dispositivos y Mistique+, con «Actualizar hoy» y «Rellenar días…») y «Actividad» (últimos eventos). La ficha de usuario enseña las respuestas de la bienvenida, los días activos, la procedencia, las últimas visitas y los últimos eventos.
  - **Privacidad y cookies** en los 5 idiomas: registro de actividad de la app, preguntas de la bienvenida, GTM, publicidad (ninguna activa) y almacenamiento de sesión. Además se corrige lo de la fecha de nacimiento: desde el 16-12-2026 la app la guarda en la cuenta, no solo en el dispositivo.
- **Pendiente tuyo:** configurar el contenedor ([M32](TAREAS-MANUALES.md#m32)), desplegar las métricas de la app y rellenar los 30 días anteriores ([M33](TAREAS-MANUALES.md#m33)) y que el abogado revise los textos nuevos ([M14](TAREAS-MANUALES.md#m14)).
- **Comprobar tras publicar:** con las cookies rechazadas, ninguna petición a `googletagmanager.com`; al aceptarlas, sí, y en *Vista previa* de GTM `cta_click` con `location: hero` al pulsar el botón del hero.

### W37 · Oferta de inauguración y panel de administración completo — Falta
- [x] **Hecho el 21-12-2026.** **Qué pasaba:** no había nada que anunciara la prueba gratis de 7 días. El panel no decía de dónde venía cada usuario ni qué hacía en la app (solo nombres técnicos de eventos), no tenía nada de dinero ni avisaba de nada.
- **Arreglo:**
  - **Oferta de inauguración** (`components/LaunchOffer.tsx`): ventana con los 7 días gratis del plan anual en la portada, el blog y las cartas, una vez por visita y después del banner de cookies. Sin fecha de fin, así que el texto no habla de tiempo limitado. Mide `offer_view`, `offer_dismiss` y `plan_select` con `location: offer`; el botón lleva `paywall=annual` y `utm_medium=offer`.
  - **Panel** con menú lateral: Inicio, Usuarios, Actividad, Monetización, Finanzas, Analíticas y Avisos (README, «Panel de administración»). Usuarios con procedencia (web o directo a la app), dispositivo y país; la actividad, en frases; gráficos de ingresos, MRR y suscriptores; avisos de compras e hitos al momento.
  - **Servidor de la app** (desplegado el 21-12-2026): copia de suscripciones, cobros y reembolsos de Stripe y los avisos.
  - **Privacidad y cookies** en los 5 idiomas: los importes y fechas de cobros y reembolsos, y la fila `mistique_offer`.
- **Pendiente tuyo:** rellenar los días anteriores y traer el historial de Stripe ([M33](TAREAS-MANUALES.md#m33)), añadir 3 eventos al webhook de Stripe ([M34](TAREAS-MANUALES.md#m34)) y la regla de GTM de los eventos nuevos ([M32](TAREAS-MANUALES.md#m32)).
- **Comprobar tras publicar:** en una ventana privada, acepta las cookies y espera 6 s: sale la oferta; al recargar ya no sale.

---

## Ya hecho (para no repetirlo)

- `06354e0`: páginas legales, newsletter, contacto, banner de cookies con Consent Mode v2, GTM y Search Console.
- `b3c9cdc`: la landing ya no promete lo que la app no tiene. Revelar con un toque, 1 consulta gratis al día, cuenta obligatoria y diario real.
- `53577c1`: el panel `/admin/` recalcula Mistique+ igual que la app y ya no muestra polvo, XP, logros ni avisos.
- Auditoría estratégica (15-12-2026), lo que tocaba a la landing:
  - **Precios recomendados**: 5,99 €/mes y 39,99 €/año, ya creados en Stripe (M5).
- 16-12-2026, revisión de UX/UI y rendimiento:
  - **Fuera las tiradas gratis de la landing** (van en la app) y todo lo de «sin IA» (titular, descripción, FAQ y términos). Las 20 URL que estuvieron publicadas redirigen (308) a la portada de su idioma (`vercel.json`). El título y la descripción de la portada (Google y redes) tampoco dicen ya «tiradas gratis»: ahora «Carta del día y tarot diario» en los 5 idiomas.
  - **Tiradas**: rejilla de 5 × 2 en escritorio, con la frase de cada tirada de la app; la etiqueta Mistique+ solo en las de pago.
  - **Móvil**: menos espacio entre secciones, pasos del ritual y hábitos en formato compacto, pie en dos columnas. Cabecera más opaca.
  - **Hero y cinta**: una sola nota bajo el botón; la píldora de la luna, corta en móvil (una línea); fuera la cinta de nombres de tiradas bajo las cifras; la cinta de arcanos, en una fila (88 → 44 imágenes).
  - **Contraste**: el gris secundario (`--text-mute`) pasa de 3,6–4,5:1 a 5,1–6,4:1, AA en todos los fondos.
  - **Fluidez**: las animaciones en bucle solo mueven `transform` y `opacity` (las hace la GPU). Fuera el desenfoque de la aurora, del revelado y del titular; el borde de Mistique+ solo gira al pasar el ratón; el astrolabio gira como dos capas; el grano va dentro del cielo fijo. En reposo, el trabajo del hilo principal baja de ~50 % a ~3 % pasados los primeros segundos (medido en Edge sin pantalla).
- 16-12-2026, SEO y contenido ([ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md)):
  - **Blog en español** (`/es/blog/`) con 4 guías: carta del día, arcanos mayores, tirada de tres cartas y tarot sí o no. Enlazan a los 78 significados (comprobados: todos responden 200) y terminan con un botón a la app (`utm_content=blog_<slug>`).
  - **Datos estructurados:** `Blog`, `BlogPosting` y `BreadcrumbList` en el blog; `WebSite` en la portada. **Sitemap** con el blog y fechas reales (`lastmod`) en artículos y textos legales.
  - **Descripciones** de la portada recortadas a ≤ 155 caracteres en los 5 idiomas, para que Google no las corte.
  - Enlace «Blog» en el menú y el pie, solo en los idiomas con artículos.
  - **Buscadores y asistentes con IA (W32, 17-12-2026):** ver arriba y [ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md) §10.
  - **Más contenido (W34, 18-12-2026):** sección «Aprende a leer las cartas» en la portada, 4 guías nuevas (el blog pasa a 8) y enlaces cruzados. Sitemap: 439 URL.
  - **Blog en los 5 idiomas (W35, 19-12-2026):** las 8 guías en inglés, portugués, francés e italiano (40 artículos) y la portada con las guías en miniatura. Sitemap: 475 URL.
  - **Significados en el dominio principal (W25, M27):** las 395 páginas de las cartas (`/es/tarot/la-estrella/`, `/it/tarocchi/la-stella/`…) pasan de la app a la landing, con las mismas URL, los mismos textos y el arte de la app. Integradas en el diseño de la web (menú, pie, idioma), con `Article`, `BreadcrumbList`, hreflang, «Aprende más» hacia el blog (W31) y en el sitemap (435 URL). La app redirige las antiguas con un 301.
