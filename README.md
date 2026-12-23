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
npm run og                   # regenera public/og/: la imagen de cada idioma y la de cada artículo (al publicar uno)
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
    site.ts                    URLs, GTM, Search Console, datos del titular, `appUrl()` con sus `utm_*`
    pricing.ts                 ÚNICA fuente de precios (euros en todos los idiomas, como Stripe)
    content.ts                 tiradas y barajas (copia de shared/spreads.ts y del catálogo)
  content/legal/*.ts           textos legales por idioma (`es.ts` es la referencia)
  content/blog/                artículos del blog (`<idioma>/<slug>.ts`) y su registro (`index.ts`)
  content/cards.generated.ts   datos ligeros de las 78 cartas copiados de la app (`npm run sync:cards`; no editar a mano)
  content/meanings/*.json      texto completo de cada carta por idioma, copiado de la app (no editar a mano)
  i18n/dictionaries/*.ts       textos; `es.ts` es la referencia y tipa al resto
  i18n/pages.ts                rutas traducidas de las páginas secundarias (/es/terminos/, /en/terms/…)
  lib/                         analytics (`track`), consentimiento, newsletter, fase lunar, tipo de dispositivo
  styles/globals.css           tokens "Observatorio" (colors.ts, Radii, Space)
  styles/fonts.ts              fuentes con next/font/local (precarga y respaldo ajustado)
assets/decks/                  escaneos originales de las barajas (no se publican)
public/cards/                  arcanos mayores ligeros para la landing (`npm run cards:landing`)
public/og/                     imagen para compartir por idioma y por artículo (`blog/<idioma>/<slug>.jpg`), con `npm run og`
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
| §6 Medición | Desde el 21-12-2026, con el mismo contenedor de GTM y la misma propiedad de GA4 que la app: `cta_click`, `plan_select`, `lang_switch`, `faq_open`, `card_page_view`, `offer_view`, `offer_dismiss` (ver «Analítica»). `utm_*` en todos los enlaces a la app web |
| §7 Accesibilidad | skip link, foco dorado, teclado completo, `aria-*`, contraste AA, reduced-motion |

## Pendiente antes de publicar (checklist del brief)

- [x] **Dominio de la app web** en `.env`: `NEXT_PUBLIC_WEB_APP_URL` (por defecto `https://app.mistiquetarot.com`). La app lee `utm_*` y `paywall=annual|monthly` (`src/services/launch.ts` en su repo).
- [x] **Precios en Stripe**: 5,99 €/mes y 39,99 €/año, iguales en `src/config/pricing.ts` y en Stripe (M5 de `docs/TAREAS-MANUALES.md`).
- [ ] **Capturas** de la app por idioma si se quiere sustituir las maquetas HTML (móvil del hero y diario).
- [ ] **Datos del titular** en `owner` (`config/site.ts`): NIF, domicilio y, si es sociedad, registro. Los exige el aviso legal (art. 10 LSSI); los campos vacíos no se muestran.
- [ ] **Revisión legal**: los textos de `content/legal/` son una base redactada para Mistique; que los revise un abogado (sobre todo desistimiento, edad mínima y transferencias).
- [ ] **Configurar el contenedor de GTM** para las dos webs ([M32](docs/TAREAS-MANUALES.md#m32)) y comprobarlo en *Vista previa*.
- [ ] **Regla de Firestore de la newsletter** desplegada y variables `NEXT_PUBLIC_FIREBASE_*` en Vercel (ver «Newsletter»).
- [x] **Consentimiento en la app web**: la app lee y escribe la cookie `mistique_consent` (compartida en `.mistiquetarot.com`) y no mide nada hasta que hay `a: true`.

## Analítica: Google Tag Manager y cookies

La landing y la app comparten la cookie de consentimiento, el contenedor de GTM (`GTM-TLF8XKCL`), la propiedad de GA4
(`G-R5MT3ZVNES`) y el proyecto de Firebase. El contrato completo está en el repo de la app (`docs/landing-analitica.md`).
Hasta el 21-12-2026 la landing tenía su propio contenedor (`GTM-WBM7DNJF`) y su propia propiedad (`G-VMMVTSE5LY`), que
ya no reciben datos.

- **Consentimiento** (`lib/consent.ts`): el banner (`components/CookieBanner.tsx`) guarda la elección 12 meses en la cookie
  `mistique_consent`, en el dominio raíz (`{"v":1,"a":analítica,"m":publicidad,"t":ms}`, con `encodeURIComponent`). La app la
  lee y la escribe igual: **si `CONSENT_VERSION` cambia aquí, hay que cambiar `VERSION` en `src/services/consent.ts` de la app**.
  «Rechazar» está al mismo nivel que «Aceptar». Se reabre desde «Configurar cookies» en el pie o en la política de cookies.
- **GTM** (`components/GoogleTagManager.tsx`, `site.gtmId`; `NEXT_PUBLIC_GTM_ID` lo cambia o, vacío, lo desactiva) **solo se
  carga con permiso de analítica**, en builds de producción. Antes fija el modo de consentimiento (publicidad solo si también
  se aceptó) y deja `site: 'landing'` en el `dataLayer` (la app pone `site: 'app'`). Si el permiso ya estaba, se carga desde
  el `<head>`; si se da después, al aceptar. Al retirarlo, lo cargado deja de usar cookies y se borran `_ga*` (y las de
  publicidad, si las hubiera).
- **Eventos** (`track()` en `lib/analytics.ts`): misma forma que en la app. Antes de cada uno se vacía el modelo de datos de
  GTM, y van con `event`, `site`, `lang`, `page_path` y sus parámetros. Sin permiso no se envía nada.

  | Evento | Cuándo | Parámetros |
  | --- | --- | --- |
  | `cta_click` | Botón o enlace a la app (`[data-cta]`, por delegación en `components/Analytics.tsx`) | `location` (`nav`, `hero`, `pricing`, `final`, `blog`, `card_page`, `card_index`, `offer`), `label` (texto del botón) |
  | `plan_select` | Botón de Mistique+ (`[data-cta][data-plan]`) | `plan` (`annual` o `monthly`), `location` |
  | `lang_switch` | Cambio de idioma | `from`, `to` |
  | `faq_open` | Abre una pregunta frecuente | `faq_id` (el `id` del diccionario) |
  | `card_page_view` | Ficha de una carta (si el permiso llega después, se envía entonces) | `card` (su slug) |
  | `offer_view`, `offer_dismiss` | Sale la oferta de inauguración / se cierra sin elegirla (elegirla da `plan_select` con `location: offer`) | `offer` (`launch_trial`), `format` (`modal`: ventana; `bar`: barra abajo en el móvil, desde el 23-12-2026) |
  | `newsletter_signup`, `contact_mailto`, `billing_toggle`, `demo_reveal` | Alta, correo de contacto, interruptor anual/mensual, demo del ritual | — |

  Las vistas de página y el desplazamiento los mide GA4 (medición mejorada) o GTM; las secciones de la portada llevan
  `data-section` por si se quiere un activador de visibilidad.
- **Enlaces a la app** (`appUrl()` en `config/site.ts`): `utm_source=landing`, `utm_medium=<location>`,
  `utm_campaign=<home|blog|card_page|card_index|legal>`, `utm_content=<idioma>` y, en el blog y las cartas, `utm_term=<slug>`.
  Los planes añaden `paywall=annual|monthly`. Si la visita llegó con sus propios `utm_*` (una campaña), los enlaces a la app los
  llevan tal cual: `Analytics` los cambia justo antes de seguir el enlace y, con permiso de analítica, los guarda durante la
  visita en `sessionStorage` (`mistique_utm`).
- **Configuración del contenedor** (una vez, para las dos webs): [M32](docs/TAREAS-MANUALES.md#m32). Lo más importante: la
  etiqueta de GA4 **no** debe dispararse en la app, que envía a GA4 por su cuenta.
- **PostHog** (opcional, `NEXT_PUBLIC_POSTHOG_KEY`): recibe los mismos eventos, solo con permiso de analítica y sin cookies.
- **Search Console**: la meta `google-site-verification` está en `/` y en todas las páginas (`site.googleVerification`).

## Oferta de inauguración

`components/LaunchOffer.tsx`, en la portada, el blog y las cartas (no en `/admin/` ni en las páginas legales): una ventana con
la prueba gratis de Mistique+ (`TRIAL_DAYS` días, plan anual, solo en la primera suscripción, como la app). En el móvil
(hasta 639 px), en el blog y las cartas, es una barra abajo que no tapa la lectura: Google desaconseja en el móvil las
ventanas que tapan el contenido, y por esas páginas entra la gente desde el buscador (desde el 23-12-2026). Sale una vez por
visita (`sessionStorage` `mistique_offer`), cuando ya se ha contestado al banner de cookies y a los 12 s (6 s si se acaba de
contestar) o al bajar el 45 % de la página. El botón lleva a la app con `paywall=annual` y `utm_medium=offer`. Textos en
`offer` de cada diccionario. Se apaga o se le pone fecha de fin en `launchOffer` (`config/site.ts`): sin fecha, el texto no
puede decir «por tiempo limitado».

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
- **Enlaces en el texto:** `[texto](card:m17)` va al significado de la carta (`card:index` al índice de cartas), `[texto](blog:<slug>)` a otro artículo del mismo idioma y `[texto](app:blog)` a la app con sus `utm_*` (`utm_medium=blog`).
- **Bloques especiales:** `cards` (ficha de cada carta con imagen y palabras clave), `yesNo` (tabla de sí/no de un palo o de los arcanos mayores), `steps`, `table`, `note` y `cta`. La caja `cta` lleva a la app con `utm_medium=blog`, `utm_campaign=blog` y `utm_term=<slug>`.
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

| Sección | Qué hace |
|---|---|
| Inicio | Hoy en directo (activos, conectados ahora, cuentas nuevas), usuarios en total, suscriptores de pago, MRR e ingresos del mes; activos e ingresos por día; últimos avisos, cuentas nuevas con su procedencia, lo último que pasa en la app, de dónde llegan y países |
| Usuarios | Las 1000 cuentas más recientes (se pueden cargar más) con procedencia (web o directo a la app, buscador, asistente con IA, red social, campaña), dispositivo, país, alta, última vez, tiradas y plan. Filtros por todo eso y búsqueda por nombre o UID. La ficha cuenta qué ha hecho cada persona, día a día y en frases («Sacó su carta del día: La Estrella», «Se conectó a las 16:02 desde iPhone»), con su suscripción y sus cobros. Acción: regalar/quitar Mistique+ (`promo`) |
| Actividad | Lo que pasa en la app, en directo y en frases (consulta de grupo `events`), con filtros: lo importante, compras, carta del día, tiradas, conexiones, altas o todo |
| Monetización | Suscriptores de pago, en prueba, conversión de la prueba, cancelaciones, cobros pendientes, bajas y regalados; evolución diaria; lista de suscripciones; paywall |
| Finanzas | Ingresos del mes (frente al mes anterior), MRR, ARR, ingreso medio, facturado y reembolsado; ingresos por mes y por día, MRR por día, por plan, altas frente a renovaciones; últimos cobros y reembolsos. «Traer historial de Stripe» (`syncBilling`) copia lo anterior al despliegue |
| Analíticas | Lo que calcula cada noche la app en `metricsDaily/{fecha}` (ver abajo), más países e idiomas y a qué hora y qué día de la semana entran |
| Avisos | Compras, renovaciones, pruebas, cancelaciones, cobros fallidos, reembolsos e hitos (`adminAlerts`, los escribe el servidor de la app). Llegan solos con el panel abierto: contador en el menú y en el título de la pestaña y aviso abajo a la derecha. Solo en el panel, sin correo ni notificaciones |
| Opiniones | Colección `feedback` por tipo, marcar leída |
| Newsletter | Altas de `newsletter`, descarga en CSV (sin repetidos) y baja |
| Registro | `adminLog`: quién hizo qué desde el panel |

**De dónde salen los datos** (`components/admin/data.ts`): «Llegó desde» es la procedencia de la primera visita medida
(`users/{uid}.acquisition` o, para las cuentas de hoy, su primera sesión): **Web** si vino de un enlace de mistiquetarot.com
(`utm_source=landing`), **Directo a la app** si abrió la app sin pasar por otra web. Solo existe para quien aceptó la
analítica; si no, «Sin datos» (y en su ficha, lo que contestó en la bienvenida). El país sale de la zona horaria del
dispositivo (`users/{uid}.tz`, `components/admin/zones.ts`), no de la IP. Suscripciones, cobros y reembolsos son copias que
guarda el webhook de Stripe de la app (`subscriptions`, `payments`, `refunds`), con un interruptor Reales/Pruebas.

### Analíticas

`components/admin/metrics/`. La función `computeMetrics` de la app escribe cada noche (00:30, hora de Madrid) las cifras del
día anterior en `metricsDaily/{AAAA-MM-DD}`; `types.ts` copia su tipo (`DailyMetrics` en `shared/metrics.ts` de la app: si
cambia allí, cambiarlo aquí). El panel lee los últimos 100 días y enseña:

- **Cifras** del último día completo frente a 7 días antes: DAU, WAU, MAU, DAU/MAU, cuentas nuevas, activación, retención D1,
  D7 y D30 (de la cohorte de hace 1, 7 y 30 días), Mistique+ activos y conversión del paywall.
- **Gráficos y desgloses** del periodo: usuarios activos, cuentas nuevas y activación, retención por cohortes, embudo,
  paywall, uso, procedencia, respuestas de la bienvenida, dispositivos e idiomas, y la última foto de las suscripciones.
- Sesiones, pantallas, eventos, embudo, paywall y procedencia son **solo de quien aceptó la analítica**: cada bloque dice qué
  parte de los usuarios activos cubre (`users.tracked / users.active`). El resto cubre a todos.
- **«Actualizar hoy»** y **«Rellenar días…»** llaman a `refreshMetrics` (`us-central1`), de 15 en 15 días y en orden. Solo
  funciona con un email de `ADMIN_EMAILS` (variable de las functions de la app) o el *custom claim* `admin`.
- Las reglas (`metricsDaily`, `events`, `sessions`) y los índices se despliegan desde el repo de la app
  (`npm run deploy:backend`): aquí no hay nada de Firestore que tocar.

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
forma diferida y solo si hay clave **y** se ha aceptado la analítica; GTM, de forma asíncrona y también solo con permiso. Las fuentes van con
`next/font/local` (`styles/fonts.ts`): se precargan Instrument Serif y Sans; Cinzel no. Si hace falta bajar peso,
quitar pesos sin usar de ese archivo. Las imágenes de `public/cards/` y `public/og/` se cachean desde `vercel.json`.
