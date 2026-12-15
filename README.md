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
```

## Estructura

```
src/
  app/
    (root)/page.tsx            /  → redirige a /es/ /en/ /pt/ /fr/ /it/ (elección guardada o idioma del navegador)
    [lang]/layout.tsx          <html lang>, metadata, hreflang + x-default
    [lang]/page.tsx            las secciones de la portada + JSON-LD (WebApplication + FAQPage)
    [lang]/[page]/page.tsx     tiradas gratis, términos, privacidad, cookies, aviso legal, newsletter y contacto
    global-not-found.tsx       404 de todo el sitio, en el idioma de la URL
    sitemap.ts · robots.ts
  components/                  una pieza por sección (Hero, Ritual, Spreads, Decks, Pricing, Faq…)
  config/
    site.ts                    URLs, GTM, Search Console, datos del titular, `appUrl()` con UTM
    pricing.ts                 ÚNICA fuente de precios (euros en todos los idiomas, como Stripe)
    content.ts                 tiradas y barajas (copia de shared/spreads.ts y del catálogo)
  content/legal/*.ts           textos legales por idioma (`es.ts` es la referencia)
  i18n/dictionaries/*.ts       textos; `es.ts` es la referencia y tipa al resto
  i18n/pages.ts                rutas traducidas de las páginas secundarias (/es/terminos/, /en/terms/…)
  lib/                         analytics, consentimiento, newsletter, fase lunar, tipo de dispositivo
  styles/globals.css           tokens "Observatorio" (colors.ts, Radii, Space)
  styles/tarot.css             tiradas gratis (solo lo cargan sus páginas)
  tarot/                       tiradas gratis: tipos (index.ts), textos por idioma (data/*.json) y
                               lógica de la app (shared/), copiados con `npm run sync:tarot`. No editar a mano
  styles/fonts.ts              fuentes con next/font/local (precarga y respaldo ajustado)
assets/decks/                  escaneos originales de las barajas (no se publican)
public/cards/                  cartas ligeras para la landing: arcanos mayores de 3 barajas y las 78 de RWS 1909 para las tiradas (`npm run cards:landing`)
public/og/                     imagen para compartir por idioma (`npm run og`)
scripts/                       check-i18n, landing-cards, og-images, sync-tarot
vercel.json                    cabeceras HTTP
```

## Qué cubre del brief

| Brief | Implementación |
|---|---|
| §2–3 Secciones y textos | 12 secciones en orden, textos literales en es y traducidos a en / pt-BR / fr / it |
| Hero: CTA | Un único botón a la carta del día gratis (`/es/carta-del-dia/`), sin cuenta, y nota «sin descargas». El mockup muestra la barra del navegador con el dominio de la app |
| Tiradas gratis | Carta del día, sí o no, tres cartas y tirada del corazón (`/es/carta-del-dia/`, `/es/tarot-si-o-no/`, `/es/tirada-tres-cartas/`, `/es/tarot-del-amor/` y su versión en cada idioma). Se barajan en el navegador con `crypto.getRandomValues`; textos y reglas copiados de la app, sin IA. La pregunta no sale del navegador |
| Hero: carta que gira | `FlipOnView` al entrar en pantalla; con reduced-motion aparece revelada |
| El ritual | Demo interactiva: un toque (o Intro/Espacio) da la vuelta a la carta, como en la app. Vibra 30 ms si el móvil lo permite. Sin sonido |
| Tiradas | Carrusel con scroll-snap y diagrama de cada tirada; datos en `config/content.ts` |
| Barajas | Inclinación 3D con reflejo (imita `TarotCard.tsx`) |
| Mistique+ | Interruptor anual/mensual, «Ahorra X %» calculado, precios desde `config/pricing.ts` |
| FAQ | `<details>/<summary>` + JSON-LD `FAQPage` |
| CTA final | Luna en su fase real, calculada en el navegador |
| §4 Visual | Tokens del tema, Instrument Serif/Sans y Cinzel (marca, antetítulos, numerales) **autoalojadas** (`@fontsource`, sin Google Fonts) |
| §5 SEO | title/description por idioma, canonical, hreflang + x-default, OG/Twitter, `WebApplication`, sitemap con alternates |
| §6 Medición | `landing_view`, `landing_cta_click` (`cta` + `plan` en Mistique+), `landing_section_view` (50 %), `landing_faq_open`, `landing_lang_change`, `tool_shuffle` y `tool_reading` (`tool`). UTM en todos los enlaces a la app web |
| §7 Accesibilidad | skip link, foco dorado, teclado completo, `aria-*`, contraste AA, reduced-motion |

## Pendiente antes de publicar (checklist del brief)

- [ ] **Dominio de la app web** en `.env`: `NEXT_PUBLIC_WEB_APP_URL` (por defecto `https://app.mistiquetarot.com`). La app debe aceptar `utm_*` y `paywall=annual|monthly` (CTA de Mistique+).
- [ ] **Precios en Stripe**: la landing enseña 5,99 €/mes y 39,99 €/año (`src/config/pricing.ts`); crear esos precios en Stripe (M5 de `docs/TAREAS-MANUALES.md`).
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

## Integración con el repo de la app

- **Textos**: los diccionarios tienen la misma forma que tendría un bloque `landing` en `src/i18n/ui/<idioma>.ts`. Si se prefiere una sola fuente, importar ese bloque desde aquí.
- **Tiradas gratis**: `npm run sync:tarot` (con la app en `../arcana`, o `APP_DIR=…`) copia `shared/deck.ts`, `consult.ts` y `reading.ts` y los textos de las 78 cartas y de las tiradas. Ejecutarlo cuando cambien en la app y desplegar. Los enlaces «Ver la carta completa» usan el mismo `slugify` que `scripts/build-seo.ts` de la app.
- **Despliegue**: `out/` contiene `/es/`, `/en/`… y `/index.html` (redirección). La app web vive en su propio subdominio (`app.…`), así que no comparte rutas con la landing. Si las páginas de cartas se sirven algún día en el dominio principal (W25 del checklist), fusionar sus HTML con `out/` o usar un *rewrite* de Vercel.
- **Sitemap**: si `scripts/build-seo.ts` ya genera `sitemap.xml`, renombrar el de aquí a `sitemap-landing.xml` y referenciarlo desde un índice.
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
