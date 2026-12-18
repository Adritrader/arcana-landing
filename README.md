# Mistique Tarot — Landing (Next.js)

Landing de **Mistique Tarot**. Partió del brief `docs/landing-page.md`, que hoy es solo histórico: la fuente de
verdad son los diccionarios y la app. Lo pendiente está en `docs/CHECKLIST-WEB.md` (código) y
`docs/TAREAS-MANUALES.md` (paneles, cuentas y temas legales).
De momento Mistique es **solo web**: todos los CTA llevan a la app web (`NEXT_PUBLIC_WEB_APP_URL`,
por defecto `https://app.mistiquetarot.com`). No hay enlaces a App Store ni Google Play.
Next.js 16 (App Router) con **export estático**: genera HTML plano por idioma en `out/`,
indexable sin JavaScript. Producción está en **Vercel**: cada push a `main` se despliega solo. Las cabeceras
HTTP (seguridad y caché) están en `vercel.json`.

```bash
npm install
cp .env.example .env.local   # rellenar URLs y analítica
npm run dev                  # http://localhost:3000/es/
npm run build                # genera out/
npm run check:i18n           # mismas claves y marcadores en los 5 idiomas
npm run og                   # regenera public/og/<idioma>.png (si cambian los textos del hero)
npm run cards:landing        # regenera public/cards/ desde assets/decks/
npm run sync:cards           # copia de la app (../arcana) los textos y las imágenes de las 78 cartas en 5 idiomas
npm run indexnow -- <rutas>  # avisa a Bing (IndexNow) de URL nuevas o cambiadas, después de publicar (docs/ESTRATEGIA-SEO.md §10)
```

## Estructura

```
src/
  app/
    (root)/page.tsx            /  → redirige a /es/ /en/ /pt/ /fr/ /it/ (elección guardada o idioma del navegador)
    [lang]/layout.tsx          <html lang>, metadata, hreflang + x-default (sin generateStaticParams: cada página genera sus idiomas)
    [lang]/page.tsx            las secciones de la portada + JSON-LD (Organization, WebSite, WebApplication, FAQPage)
    [lang]/[page]/page.tsx     términos, privacidad, cookies, aviso legal, newsletter y contacto
    [lang]/blog/               índice del blog y artículos (solo en los idiomas con artículos) + JSON-LD Blog/BlogPosting
    [lang]/tarot/ · tarocchi/  significados de las 78 cartas (`tarocchi` en italiano); el contenido está en components/MeaningsRoute.tsx
    global-not-found.tsx       404 de todo el sitio, en el idioma de la URL
    sitemap.ts · robots.ts
  components/                  una pieza por sección (Hero, Ritual, Spreads, Decks, Pricing, Faq…)
  config/
    site.ts                    URLs, GTM, Search Console, datos del titular, `appUrl()` con UTM
    pricing.ts                 ÚNICA fuente de precios (euros en todos los idiomas, como Stripe)
    content.ts                 tiradas y barajas (copia de shared/spreads.ts y del catálogo)
  content/legal/*.ts           textos legales por idioma (`es.ts` es la referencia)
  content/blog/                artículos del blog (`<idioma>/<slug>.ts`) y su registro (`index.ts`)
  content/cards.generated.ts   datos ligeros de las 78 cartas copiados de la app (`npm run sync:cards`; no editar a mano)
  content/meanings/*.json      texto completo de cada carta por idioma, copiado de la app (no editar a mano)
  i18n/dictionaries/*.ts       textos; `es.ts` es la referencia y tipa al resto
  i18n/pages.ts                rutas traducidas de las páginas secundarias (/es/terminos/, /en/terms/…)
  lib/                         analytics, consentimiento, newsletter, fase lunar, tipo de dispositivo
  styles/globals.css           tokens "Observatorio" (colors.ts, Radii, Space)
  styles/fonts.ts              fuentes con next/font/local (precarga y respaldo ajustado)
assets/decks/                  escaneos originales de las barajas (no se publican)
public/cards/                  arcanos mayores ligeros para la landing (`npm run cards:landing`)
public/og/                     imagen para compartir por idioma (`npm run og`)
public/img/cards/<idioma>/     imagen de cada carta con el arte de la app (`npm run sync:cards`)
scripts/                       check-i18n, landing-cards, og-images, sync-cards
vercel.json                    cabeceras HTTP y redirección de las antiguas tiradas gratis (16-12-2026) a la portada
```

## Qué cubre del brief

| Brief | Implementación |
|---|---|
| §2–3 Secciones y textos | Hero, cifras, ritual, tiradas, barajas, hábitos (con el diario dentro desde el 16-12-2026), planes, FAQ y CTA final; textos en es y traducidos a en / pt-BR / fr / it |
| Hero: CTA | Un único botón a la app web (igual en móvil y escritorio) y nota «sin descargas». El mockup muestra la barra del navegador con el dominio de la app. Las tiradas se hacen en la app, no en la landing |
| Hero: carta que gira | `FlipOnView` al entrar en pantalla; con reduced-motion aparece revelada |
| El ritual | Demo interactiva: un toque (o Intro/Espacio) da la vuelta a la carta, como en la app. Vibra 30 ms si el móvil lo permite. Sin sonido |
| Tiradas | Las 10 a la vista en una rejilla de 5 × 2 en escritorio (≥ 1200 px); carrusel con scroll-snap en móvil y tablet. Cada una con su diagrama y la frase que usa la app (`spreads.desc`, copiada de `src/i18n/ui/<idioma>.ts` de la app). Datos en `config/content.ts` |
| Barajas | Inclinación 3D con reflejo (imita `TarotCard.tsx`) |
| Mistique+ | Interruptor anual/mensual, «Ahorra X %» calculado, precios desde `config/pricing.ts` |
| FAQ | `<details>/<summary>` + JSON-LD `FAQPage` |
| CTA final | Luna en su fase real, calculada en el navegador |
| §4 Visual | Tokens del tema, Instrument Serif/Sans y Cinzel (marca, antetítulos, numerales) **autoalojadas** (`@fontsource`, sin Google Fonts) |
| §5 SEO | title/description por idioma, canonical, hreflang + x-default, OG/Twitter, `WebApplication`, sitemap con alternates |
| §6 Medición | `landing_view`, `landing_cta_click` (`cta` + `plan` en Mistique+), `landing_section_view` (50 %), `landing_faq_open`, `landing_lang_change`. UTM en todos los enlaces a la app web |
| §7 Accesibilidad | skip link, foco dorado, teclado completo, `aria-*`, contraste AA, reduced-motion |

## Pendiente antes de publicar (checklist del brief)

- [ ] **Dominio de la app web** en `.env`: `NEXT_PUBLIC_WEB_APP_URL` (por defecto `https://app.mistiquetarot.com`). La app debe aceptar `utm_*` y `paywall=annual|monthly` (CTA de Mistique+).
- [x] **Precios en Stripe**: 5,99 €/mes y 39,99 €/año, iguales en `src/config/pricing.ts` y en Stripe (M5 de `docs/TAREAS-MANUALES.md`).
- [ ] **Capturas** de la app por idioma si se quiere sustituir las maquetas HTML (móvil del hero y diario).
- [ ] **Datos del titular** en `owner` (`config/site.ts`): NIF, domicilio y, si es sociedad, registro. Los exige el aviso legal (art. 10 LSSI); los campos vacíos no se muestran.
- [ ] **Revisión legal**: los textos de `content/legal/` son una base redactada para Mistique; que los revise un abogado (sobre todo desistimiento, edad mínima y transferencias).
- [ ] **GA4 dentro de GTM** (ver «Analítica») y comprobar en *Vista previa* de GTM que respeta el consentimiento.
- [ ] **Regla de Firestore de la newsletter** desplegada y variables `NEXT_PUBLIC_FIREBASE_*` en Vercel (ver «Newsletter»).
- [ ] **Consentimiento en la app web**: la app usa GA4 y PostHog con cookies; debería leer la cookie `mistique_consent` (compartida en `.mistiquetarot.com`) y no medir hasta que haya `a: true`.

## Analítica: Google Tag Manager y cookies

- **GTM** (`GTM-WBM7DNJF`, en `site.gtmId`; `NEXT_PUBLIC_GTM_ID` lo cambia o, vacío, lo desactiva) se carga en el `<head>`
  de todas las páginas desde `components/GoogleTagManager.tsx`, solo en builds de producción.
- **Consent Mode v2**: todo empieza en `denied`. El banner (`components/CookieBanner.tsx`) guarda la elección 12 meses en la
  cookie `mistique_consent` (`{"v":1,"a":analítica,"m":publicidad}`) y llama a `gtag('consent','update',…)`. «Rechazar» está
  al mismo nivel que «Aceptar». Se reabre desde «Configurar cookies» en el pie o en la política de cookies.
- **GA4** se configura **en GTM**, no en el código: etiqueta *Google tag* con el ID de medición (`G-…`) y, para los eventos de
  la landing, una etiqueta *GA4 Event* con activador *Evento personalizado* (`landing_.*|newsletter_signup|contact_mailto`, regex).
  `track()` los deja en el `dataLayer` con sus parámetros como variables de capa de datos.
- `consent_update` llega también al `dataLayer` por si alguna etiqueta lo necesita.
- **Search Console**: la meta `google-site-verification` está en `/` y en todas las páginas (`site.googleVerification`).

## Páginas legales, newsletter y contacto

Rutas por idioma en `i18n/pages.ts`; textos de interfaz en los diccionarios (`footer`, `consent`, `pages`) y textos legales en
`content/legal/<idioma>.ts` (formato en `content/legal/types.ts`: `[texto](@privacy)` enlaza a otra página, `**negrita**`,
`{email}`/`{company}`/`{site}`/`{app}` salen de `config/site.ts`). Al cambiarlos, actualizar `legalUpdated` en `config/site.ts`.

- **Contacto**: sin servidor. El formulario abre el correo del usuario con asunto y mensaje preparados para `site.contactEmail`.
- **Newsletter**: el formulario crea un documento en la colección `newsletter` de Firestore (SDK *lite*, cargado solo al enviar).
  Las altas se ven, se exportan a CSV y se dan de baja en `/admin/#newsletter`. Necesita esta regla en `firestore.rules`
  (repo de la app) y desplegarla con `firebase deploy --only firestore:rules`:

  ```
  match /newsletter/{id} {
    allow read, delete: if isAdmin();
    allow create: if request.resource.data.keys().hasOnly(['email', 'lang', 'source', 'consent', 'at'])
      && request.resource.data.keys().hasAll(['email', 'lang', 'source', 'consent', 'at'])
      && request.resource.data.email is string
      && request.resource.data.email.size() <= 254
      && request.resource.data.email.matches('^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$')
      && request.resource.data.lang in ['es', 'en', 'pt', 'fr', 'it']
      && request.resource.data.source == 'landing'
      && request.resource.data.consent == true
      && request.resource.data.at == request.time;
  }
  ```

  Mientras falte la regla (o las variables de Firebase en Vercel), el formulario muestra un error con el email de contacto.

## Blog

Estrategia, mapa de palabras clave, calendario y plantilla de cada artículo: [docs/ESTRATEGIA-SEO.md](docs/ESTRATEGIA-SEO.md).

- **Añadir un artículo:** crea `src/content/blog/<idioma>/<slug>.ts` (formato en `content/blog/types.ts`) y súmalo a la lista `posts` de `content/blog/index.ts`. El índice, el sitemap, el JSON-LD, el hreflang y el enlace «Blog» del menú se generan solos. En cuanto un idioma tiene un artículo, aparece su blog.
- **Enlaces en el texto:** `[texto](card:m17)` va al significado de la carta en la app (`card:index` al índice de cartas), `[texto](blog:<slug>)` a otro artículo del mismo idioma y `[texto](app:<cta>)` a la app con UTM (`utm_content=<cta>`).
- **Bloques especiales:** `cards` (ficha de cada carta con imagen y palabras clave), `yesNo` (tabla de sí/no de un palo o de los arcanos mayores), `steps`, `table`, `note` y `cta`. La caja `cta` lleva a la app con `utm_content=blog_<slug>`.
- **Traducciones:** son archivos aparte, con su propio slug; `translations` une las versiones.
- **Fechas:** `updated` es la fecha que publica el sitemap; cámbiala solo si el contenido cambia de verdad.

## Integración con el repo de la app

- **Textos**: los diccionarios tienen la misma forma que tendría un bloque `landing` en `src/i18n/ui/<idioma>.ts`. Si se prefiere una sola fuente, importar ese bloque desde aquí.
- **Despliegue**: `out/` contiene `/es/`, `/en/`… y `/index.html` (redirección). La app web vive en su propio subdominio (`app.…`) y no comparte rutas con la landing. Los significados de las cartas se publican aquí desde el 16-12-2026 (W25); la app redirige con un 301 sus URL antiguas (`/xx/tarot/*`, `/it/tarocchi/*`) en su `vercel.json`.
- **Sitemap**: el de la landing lleva la portada, los significados, el blog y las páginas secundarias. La app tiene el suyo, solo con sus guías (tiradas, sí o no y signos), que enlazan a las cartas de aquí.
- **Datos de las cartas**: `npm run sync:cards` se relanza dentro de la app (por defecto en `../arcana`, con su `tsx` para que resuelvan sus alias). Desde ahí escribe en la landing `src/content/cards.generated.ts`, `src/content/meanings/<idioma>.json` y `public/img/cards/<idioma>/<id>.webp` (el mismo arte que la app). Falla si dos cartas de un idioma tendrían la misma URL. Hay que repetirlo si cambian en la app los textos, las correspondencias o el arte, y subir el resultado.
- **Redirección por idioma**: `/` redirige con un script inline (elección guardada o idioma del navegador). Se podría hacer en el servidor con un *middleware* de Vercel, pero el export estático no lo necesita.

## Panel de administración (`/admin/`)

Página cliente (no indexada) conectada al mismo proyecto Firebase que la app (el ID del proyecto
no se puede renombrar). El panel lee y escribe directamente en Firestore y `firestore.rules`
(repo de la app) limita qué puede tocar. Admin = email de Google incluido en `isAdmin()` de esas reglas.

| Pestaña | Qué hace |
|---|---|
| Resumen | Usuarios totales, altas 7/30 días, Mistique+ activos, opiniones y conversión |
| Usuarios | Lista paginada (filtro Mistique+), abrir por UID, ficha con perfil (suscripción, racha, consultas de hoy, tiradas, diario), accesos premium y últimas tiradas. Acción: regalar/quitar Mistique+ (`promo`) |
| Opiniones | Colección `feedback` por tipo, marcar leída |
| Newsletter | Altas de `newsletter`, descarga en CSV (sin repetidos) y baja |
| Registro | `adminLog`: quién hizo qué desde el panel |

Escrituras en `src/components/admin/actions.ts` (copia `recomputePremium` de las functions: mantenerlas iguales).
No se muestran preguntas de tiradas ni el diario. Sin Admin SDK no hay emails de usuarios ni bloqueo de
cuentas: eso se hace en Firebase Console → Authentication.

Puesta en marcha:

1. `.env.local` con las variables `NEXT_PUBLIC_FIREBASE_*` (ver `.env.example`) y las mismas en Vercel → *Settings → Environment Variables* (sin ellas `/admin/` y la newsletter no funcionan en producción).
2. Firebase Console → Authentication → Sign-in method: activar **Google**, y en *Authorized domains* añadir el dominio donde se publique la landing.
3. Nuevo admin: añadir su email en `isAdmin()` de `firestore.rules` y, desde el repo de la app, `firebase deploy --only firestore:rules`.

## Pruebas A/B (PostHog)

Los puntos sugeridos en el brief (titular, orden de CTA, posición de Mistique+) se pueden
activar leyendo `posthog.getFeatureFlag()` en un componente cliente. Para no penalizar el LCP,
mantener el HTML por defecto y aplicar la variante solo tras hidratar.

## Rendimiento

Todo es HTML estático; JS mínimo (React + pequeños componentes cliente). PostHog se carga de
forma diferida y solo si hay clave **y** se ha aceptado la analítica; GTM, de forma asíncrona. Las fuentes van con
`next/font/local` (`styles/fonts.ts`): se precargan Instrument Serif y Sans; Cinzel no. Si hace falta bajar peso,
quitar pesos sin usar de ese archivo. Las imágenes de `public/cards/` y `public/og/` se cachean desde `vercel.json`.
