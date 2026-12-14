# Mistique Tarot — Landing (Next.js)

Landing de **Mistique Tarot** construida a partir de `landing-page.md`.
De momento Mistique es **solo web**: todos los CTA llevan a la app web (`NEXT_PUBLIC_WEB_APP_URL`,
por defecto `https://app.mistiquetarot.com`). No hay enlaces a App Store ni Google Play.
Next.js 16 (App Router) con **export estático**: genera HTML plano por idioma en `out/`,
indexable sin JavaScript y desplegable en Firebase Hosting como el resto de la web pública.

```bash
npm install
cp .env.example .env.local   # rellenar URLs y analítica
npm run dev                  # http://localhost:3000/es/
npm run build                # genera out/
npm run check:i18n           # mismas claves y marcadores en los 5 idiomas
npm run deploy:web           # build + firebase deploy --only hosting
```

## Estructura

```
src/
  app/
    (root)/page.tsx            /  → redirige a /es/ /en/ /pt/ /fr/ /it/ (elección guardada o idioma del navegador)
    [lang]/layout.tsx          <html lang>, metadata, hreflang + x-default
    [lang]/page.tsx            las 12 secciones + JSON-LD (WebApplication + FAQPage)
    [lang]/opengraph-image.tsx imagen OG 1200×630 por idioma (generada en build)
    sitemap.ts · robots.ts
  components/                  una pieza por sección (Hero, Ritual, Spreads, Decks, Pricing, Faq…)
  config/
    site.ts                    URLs (landing y app web), `appUrl()` con UTM, rutas legales
    pricing.ts                 ÚNICA fuente de precios por moneda (EUR/USD/BRL)
    content.ts                 tiradas y barajas (copia de shared/spreads.ts y del catálogo)
  i18n/dictionaries/*.ts       textos; `es.ts` es la referencia y tipa al resto
  lib/                         analytics, fase lunar, tipo de dispositivo (solo analítica)
  styles/globals.css           tokens "Observatorio" (colors.ts, Radii, Space)
scripts/check-i18n.ts
firebase.json
```

## Qué cubre del brief

| Brief | Implementación |
|---|---|
| §2–3 Secciones y textos | 12 secciones en orden, textos literales en es y traducidos a en / pt-BR / fr / it |
| Hero: CTA | Un único botón a la app web (igual en móvil y escritorio) y nota «sin descargas». El mockup muestra la barra del navegador con el dominio de la app |
| Hero: carta que gira | `FlipOnView` al entrar en pantalla; con reduced-motion aparece revelada |
| El ritual | Demo interactiva: mantener pulsada la carta (ratón, táctil o Espacio/Intro) hace crecer el halo, vibra y la revela. Sin sonido |
| Tiradas | Carrusel con scroll-snap y diagrama de cada tirada; datos en `config/content.ts` |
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
- [ ] **Precios reales** en `src/config/pricing.ts` (ahora son de ejemplo) o leerlos de RevenueCat/Stripe en build.
- [ ] **Icono**: copiar `assets/images/icon.png` a `public/` (icono, `apple-touch-icon.png` 180×180) y usarlo en `Logo.tsx`.
- [ ] **Cartas reales**: exportar con `npm run cards` a `public/decks/` y rellenar `image` en `config/content.ts`. Rider-Waite-Smith: **solo** el escaneo de 1909. Hasta entonces se muestra una ilustración SVG propia con la paleta de cada baraja.
- [ ] **Capturas** de la app por idioma (diario/estadísticas) si se quiere sustituir la tarjeta HTML de la sección 8.
- [ ] Rutas legales en `config/site.ts` (`/es/terminos/`, `/es/privacidad/`) y email de contacto.
- [ ] `NEXT_PUBLIC_SITE_URL` y verificar eventos en PostHog.
- [ ] Banner de consentimiento: GA4 arranca con Consent Mode en `denied`; hay que llamar a `gtag('consent','update',…)` cuando el usuario acepte. PostHog va sin cookies (persistencia en memoria).

## Integración con el repo de la app

- **Textos**: los diccionarios tienen la misma forma que tendría un bloque `landing` en `src/i18n/ui/<idioma>.ts`. Si se prefiere una sola fuente, importar ese bloque desde aquí.
- **Firebase Hosting**: `out/` contiene `/es/`, `/en/`… y `/index.html` (redirección). La app web vive en su propio subdominio (`app.…`), así que no comparte `rewrites` con la landing. Si las páginas de cartas se sirven en el mismo sitio que la landing, fusionar `out/` con su carpeta pública en el paso de build.
- **Sitemap**: si `scripts/build-seo.ts` ya genera `sitemap.xml`, renombrar el de aquí a `sitemap-landing.xml` y referenciarlo desde un índice.
- **Redirección por `Accept-Language` en servidor**: Firebase Hosting tiene `i18n` nativo (`"i18n": { "root": "/localized" }`), pero exige otra estructura de carpetas; la redirección por script inline de `/` es más simple y ya respeta la elección guardada.

## Panel de administración (`/admin/`)

Página cliente (no indexada) conectada al proyecto Firebase `arcana-tarot-dc21a`, el mismo que la app.
El proyecto está en el plan **Spark** (sin Cloud Functions): el panel lee y escribe directamente en
Firestore y `arcana/firestore.rules` limita qué puede tocar. Admin = email de Google incluido en
`isAdmin()` de esas reglas.

| Pestaña | Qué hace |
|---|---|
| Resumen | Usuarios totales, altas 7/30 días, Mistique+ activos, avisos, opiniones, compras |
| Usuarios | Lista paginada (filtro Mistique+), abrir por UID, ficha con perfil, accesos premium, últimas tiradas y movimientos de polvo. Acciones: regalar/quitar Mistique+ (`promo`) y sumar/restar polvo |
| Opiniones | Colección `feedback` por tipo, marcar leída |
| Registro | `adminLog`: quién hizo qué desde el panel |

Escrituras en `src/components/admin/actions.ts` (copia `recomputePremium` de las functions: mantenerlas iguales).
No se muestran preguntas de tiradas ni el diario. Sin Admin SDK no hay emails de usuarios ni bloqueo de
cuentas: eso se hace en Firebase Console → Authentication.

Puesta en marcha:

1. `.env.local` con las variables `NEXT_PUBLIC_FIREBASE_*` (ver `.env.example`).
2. Firebase Console → Authentication → Sign-in method: activar **Google**, y en *Authorized domains* añadir el dominio donde se publique la landing.
3. Nuevo admin: añadir su email en `isAdmin()` de `arcana/firestore.rules` y, desde `arcana/`, `firebase deploy --only firestore:rules`.

## Pruebas A/B (PostHog)

Los puntos sugeridos en el brief (titular, orden de CTA, posición de Mistique+) se pueden
activar leyendo `posthog.getFeatureFlag()` en un componente cliente. Para no penalizar el LCP,
mantener el HTML por defecto y aplicar la variante solo tras hidratar.

## Rendimiento

Todo es HTML estático; JS mínimo (React + pequeños componentes cliente). PostHog se carga de
forma diferida y solo si hay clave. Si hace falta bajar peso, quitar pesos de fuente sin usar
en `app/[lang]/layout.tsx`.
