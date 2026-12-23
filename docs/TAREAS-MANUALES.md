# Tareas manuales — Mistique Tarot

Lo que no se puede hacer desde el código: paneles (Vercel, Firebase, Stripe, Google, Porkbun),
decisiones de negocio y temas legales. Revisado el 15-12-2026 contra producción (`www.mistiquetarot.com`).

- Marca `[x]` al terminar.
- `→ W#` indica qué punto de [CHECKLIST-WEB.md](CHECKLIST-WEB.md) desbloquea o depende de esta tarea.

## Orden recomendado

| # | Tarea | Tiempo | Por qué primero |
|---|---|---|---|
| 1 | ✅ [M1](#m1) Dominio principal en Vercel | 5 min | Arregla canonical, hreflang y sitemap sin tocar código |
| 2 | ✅ [M2](#m2) Variables de Firebase en Vercel | 10 min | Sin ellas no funcionan ni `/admin/` ni la newsletter |
| 3 | [M3](#m3) Regla de Firestore de la newsletter | 10 min | Sin ella las altas fallan |
| 4 | [M32](#m32) Configurar GTM para la landing y la app | 30 min | Desde el 21-12-2026 la landing usa el contenedor de la app: hasta configurarlo, GA4 no recibe nada de la landing |
| 5 | [M33](#m33) Rellenar 30 días de métricas y traer el historial de Stripe | 5 min | Sin ello, «Analíticas» y «Finanzas» de `/admin/` están vacías |
| 5b | [M34](#m34) Añadir 3 eventos al webhook de Stripe | 5 min | Sin ellos no se guardan los cobros nuevos ni llegan los avisos de compras |
| 6 | [M7](#m7) Datos de recogida en GA4/GTM | 10 min | Ahora mismo podría capturar emails de los formularios |
| 7 | ✅ [M5](#m5) Precios en Stripe: 5,99 €/mes y 39,99 €/año (✅ [M6](#m6) moneda: euros) | 10 min | La landing ya enseña esos importes y la app aún cobra otros |
| 8 | ✅ [M23](#m23) `SITE_URL` de la app | 5 min | Las páginas de significados tienen el canonical en `mistique.example.com` |
| 9 | [M13](#m13) Datos del titular | 5 min | Los exige el aviso legal |
| 10 | [M9](#m9) Search Console: pedir la indexación de las páginas clave (sitemap ✅ reenviado el 22-12-2026) | 10 min al día, 3 días | Sin esto, Google tarda mucho más en encontrar el blog y los significados |
| 11 | [M28](#m28) Bing Webmaster Tools (IndexNow ya enviado) | 5 min | De Bing beben Copilot y la búsqueda de ChatGPT: sin él, esos asistentes no encuentran la web |
| 12 | ✅ [M27](#m27) Decidir dónde viven los significados | Decisión | Hecho: ya están en `mistiquetarot.com/xx/tarot/` |
| 13 | El resto | — | Por secciones, abajo |

---

## Vercel

### M1
- [x] **Elegir el dominio principal.** ✅ Hecho con la opción A: `mistiquetarot.com` es el principal y `www` redirige a él (comprobado el 15-12-2026; cierra W1).
  - **Situación:** `mistiquetarot.com` redirige (308) a `www.mistiquetarot.com`. Pero la canonical, los hreflang, el sitemap, `robots.txt` y la `og:image` apuntan a `mistiquetarot.com`. Google ve una canonical que redirige, una señal contradictoria.
  - **Opción A (recomendada, sin código):** Vercel → proyecto → *Settings → Domains*. Pon `mistiquetarot.com` como principal y `www.mistiquetarot.com` como *Redirect to mistiquetarot.com* (308).
  - **Opción B:** quedarte con `www` y avisarme para cambiar `site.url` (→ W1).
  - **Hecho cuando:** `https://mistiquetarot.com/es/` responde 200 y `https://www.mistiquetarot.com/es/` redirige a él.

### M2
- [x] **Añadir las variables de Firebase.** ✅ Hecho: comprobado el 15-12-2026 tras el despliegue `d4f414f` (`/admin/` muestra «Entrar con Google»).
  - **Dónde:** Vercel → *Settings → Environment Variables*. Añade las 6 `NEXT_PUBLIC_FIREBASE_*` con los valores de tu `.env.local`, en *Production* y *Preview*.
  - **Después:** *Deployments → Redeploy*. Las `NEXT_PUBLIC_*` se graban al compilar, así que sin redeploy no surten efecto.
  - Si quieres PostHog, añade también `NEXT_PUBLIC_POSTHOG_KEY`: desde W9 solo se carga si el visitante acepta la analítica.
  - **Hecho cuando:** en `/admin/` el botón «Entrar con Google» abre el login sin error.

---

## Firebase (proyecto de la app)

### M3
- [ ] **Desplegar la regla de la newsletter.**
  - **Qué:** en el repo de la app, `firestore.rules`, pega el bloque `match /newsletter/{id}` del README de la landing (sección «Páginas legales, newsletter y contacto»). Va antes del `match /{document=**}` final. Luego ejecuta `firebase deploy --only firestore:rules`.
  - Si quieres, lo preparo yo en el repo de la app y tú solo despliegas.
  - **Hecho cuando:** te das de alta con un email de prueba en `/es/newsletter/` y aparece en `/admin/#newsletter`.

### M4
- [x] **Autorizar el dominio en Authentication.** ✅ Hecho.
  - **Dónde:** Firebase Console → *Authentication → Settings → Authorized domains*. Comprueba que están `mistiquetarot.com` y `www.mistiquetarot.com`.
  - **Por qué:** si faltan, el login de `/admin/` falla con `auth/unauthorized-domain`.

---

## Stripe y precios

### M5
- [x] **Crear en Stripe los precios recomendados por la auditoría.** ✅ Hecho el 15-12-2026.
  - **La landing ya enseña:** 5,99 €/mes y 39,99 €/año (`src/config/pricing.ts`), con «Ahorra 44 %» y 7 días gratis en el anual.
  - **Qué hacer:** en Stripe (*Product catalog*) crea dos precios nuevos **en EUR**: 5,99 € mensual y 39,99 € anual. Los precios de Stripe no se editan: se crean nuevos y se archivan los viejos.
  - **Después:** pon sus IDs en `STRIPE_PRICE_MONTHLY` y `STRIPE_PRICE_YEARLY` de las functions de la app y despliega. Hasta entonces la landing y la app enseñan importes distintos.
  - **Precio de fundador (opcional):** 29,99 € el primer año para los primeros 200. Se hace con un cupón de Stripe (importe fijo, *once*, límite de 200 canjes) y un código de promoción. No necesita código en la landing.

### M6
- [x] **Decidir la moneda.** ✅ Euros en todos los idiomas (W3 hecho).
  - **Situación:** la app lee un único precio de Stripe por plan, con una sola moneda (`price.currency`). La landing enseña USD en inglés y BRL en portugués. Un brasileño vería R$ 119,90 y en la app le cobrarían en euros.
  - **Opción A (recomendada):** la misma moneda de Stripe en todos los idiomas. Lo cambio yo (W3).
  - **Opción B:** precios multimoneda en Stripe y adaptar el paywall de la app. Requiere trabajo en la app.

### M12
- [ ] **Consentimiento en el checkout (pregúntalo al abogado, M14).**
  - **Contexto:** en la UE, para empezar al momento un servicio digital (y cobrar tras los 7 días de prueba) suele hacer falta el consentimiento expreso del cliente y que reconozca que pierde el derecho de desistimiento.
  - **Cómo:** Stripe Checkout lo permite con `consent_collection.terms_of_service`, que se cambia en `functions/src/billing.ts` de la app, y con la URL de los términos en *Settings → Public details*.

---

## Google (GTM, GA4, Search Console)

### M7
- [ ] **Desactivar la recogida automática de datos del usuario.**
  - **Situación:** el contenedor antiguo de la landing (`GTM-WBM7DNJF`) llevaba la etiqueta de Google `G-VMMVTSE5LY` con la **recogida automática de datos proporcionados por el usuario**. Esa función busca emails y teléfonos en los formularios, y la landing tiene dos (newsletter y contacto). La política de privacidad no la menciona. Desde el 21-12-2026 la landing mide en la propiedad de la app (`G-R5MT3ZVNES`, [M32](#m32)): comprueba allí el mismo ajuste.
  - **Dónde:** GA4 (propiedad de `G-R5MT3ZVNES`) → *Administrar → Recogida y modificación de datos → Recogida de datos*. Desactiva *Recogida de datos proporcionados por el usuario* y la detección automática en la configuración de la etiqueta de Google.

### M8
- [x] ~~Configurar los eventos y el consentimiento en GTM.~~ Sustituida el 21-12-2026 por [M32](#m32): la landing ya no usa su contenedor (`GTM-WBM7DNJF`) ni su propiedad de GA4 (`G-VMMVTSE5LY`), sino los de la app. Lo que queda de aquí (retención de datos a 14 meses y vincular Search Console) está en el paso 5 de M32.

### M32
- [ ] **Configurar el contenedor de GTM para la landing y la app** (`GTM-TLF8XKCL`, en [tagmanager.google.com](https://tagmanager.google.com)). Lo pide el repo de la app (`docs/landing-analitica.md` §5); detalles de la landing en el README («Analítica»).
  - **Situación (21-12-2026):** la landing carga ya el contenedor de la app, solo con permiso de analítica, y deja en el `dataLayer` `site: 'landing'` y sus eventos. La app pone `site: 'app'` y envía a GA4 por su cuenta (Firebase Analytics), no por GTM. **Hasta que hagas esto, GA4 no recibe nada de la landing**: mejor antes de publicar el cambio o justo después.
  - **Antes:** Vercel → *Settings → Environment Variables*. Si existe `NEXT_PUBLIC_GTM_ID` con el contenedor antiguo, bórrala (el código ya trae `GTM-TLF8XKCL`) y vuelve a desplegar.
  1. **Variables:** *Variables → Variables definidas por el usuario → Nueva → Variable de capa de datos* (versión 2), una por nombre: `site`, `user_id`, `lang`, `premium`, `display`, `location`, `label`, `plan`, `faq_id`, `card`, `card_id`, `spread`, `reason`, `product`, `value`, `currency`, `trial`, `method`, `step`, `intents`, `experience`, `heard_from`, `screen_name`, `page_path`, `offer`. En *Variables integradas*, activa *Event*, *Page Hostname* y *Page Path*.
  2. **Activadores:**

     | Nombre | Tipo | Condición |
     | --- | --- | --- |
     | Landing · Inicio | Inicialización | `site` es igual a `landing` |
     | Landing · Eventos | Evento personalizado, nombre `^(cta_click\|plan_select\|lang_switch\|faq_open\|card_page_view\|newsletter_signup\|contact_mailto\|offer_view\|offer_dismiss)$` (usar regex) | `site` es igual a `landing` |
     | App · Conversiones | Evento personalizado, nombre `^(sign_up\|onboarding_complete\|purchase_start\|purchase_success)$` (usar regex) | `site` es igual a `app` |
     | App · Pantalla | Evento personalizado, nombre `screen_view` | `site` es igual a `app` |

  3. **Etiquetas de GA4 (solo la landing):**
     - *Etiqueta de Google*, ID `G-R5MT3ZVNES`, activador **Landing · Inicio**. **Nunca** *All Pages* a secas: en la app también se dispararía y cada página contaría dos veces.
     - *Google Analytics: evento GA4*, nombre `{{Event}}`, parámetros `location`, `label`, `plan`, `faq_id`, `card`, `offer` y `lang` (cada uno con su variable), activador **Landing · Eventos**.
     - En las dos: *Configuración avanzada → Configuración de consentimiento → Requerir consentimiento adicional* → `analytics_storage`. Así, si alguien retira el permiso sin recargar la página, no sale nada más.
     - **Ninguna etiqueta de GA4 con activadores de la app.** Sus eventos ya llegan a GA4.
  4. **Anuncios, solo si haces campañas.** Con el activador **App · Conversiones** y una tabla de consulta sobre `{{Event}}`: `sign_up` → `CompleteRegistration` (Meta y TikTok) o la conversión «Registro» (Google Ads); `purchase_start` → `InitiateCheckout`; `purchase_success` → `Subscribe` (o `StartTrial` si `trial` es `true`) en Meta, `CompletePayment` en TikTok y la conversión «Compra» en Google Ads, con `{{value}}` y `{{currency}}`. Cada etiqueta de anuncios exige consentimiento: *Requerir consentimiento adicional* → `ad_storage` (y `ad_user_data` en las de Google). Activa también *Administrador → Configuración del contenedor → Habilitar la vista general del consentimiento*.
     - **Avísame antes de activar cualquier plataforma de anuncios:** las políticas de privacidad y de cookies dicen hoy que no usamos ninguna, y hay que nombrarla con sus cookies (`_fbp`, `_ttp`, `_gcl_au`…) en los 5 idiomas.
     - `purchase_success` lleva el precio del plan, no lo cobrado: vale para optimizar campañas; los ingresos reales están en Stripe.
  5. **GA4** ([analytics.google.com](https://analytics.google.com), propiedad de `G-R5MT3ZVNES`):
     - *Administrar → Flujos de datos → (la web) → Configurar los ajustes de la etiqueta → Mostrar más → Lista de referencias no deseadas*: añade `mistiquetarot.com`, `checkout.stripe.com` y `billing.stripe.com`. Si no, pasar de la landing a la app o volver de Stripe abre una visita nueva atribuida a la landing o a Stripe. No hace falta medición entre dominios: las dos webs comparten dominio raíz.
     - *Eventos clave*: `plan_select`, `cta_click` y `newsletter_signup`.
     - Retención de datos a 14 meses y vincular Search Console. Y aquí también [M7](#m7) y [M29](#m29).
  6. **Probar** con *Vista previa*: la landing (`https://mistiquetarot.com`) y, en otra pestaña, la app (`https://app.mistiquetarot.com`). Acepta las cookies en las dos.
     - Landing: la etiqueta de Google se dispara en *Inicialización*; al pulsar el botón del hero sale `cta_click` con `location: hero`.
     - App: al entrar sale `user_identified`; al descubrir la carta, `daily_reveal`. La etiqueta de GA4 **no** se dispara.
     - Rechaza las cookies en la landing (o en una ventana privada): GTM no se carga.
  7. *Enviar → Publicar*, con un nombre de versión que diga qué cambió.
  - **Después:** el contenedor `GTM-WBM7DNJF` y la propiedad `G-VMMVTSE5LY` dejan de recibir datos. La propiedad guarda el histórico de la landing hasta el 21-12-2026 (consérvala si lo quieres); el contenedor se puede archivar.

### M9
- [ ] **Configurar Search Console.**
  - **Propiedad:** mejor de tipo *Dominio* (registro TXT en Porkbun), que cubre `mistiquetarot.com`, `www` y `app`. La meta de verificación ya está en todas las páginas por si usas *Prefijo de URL*. En ese caso, el prefijo debe ser el dominio que elijas en M1.
  - **Sitemaps:**
    - [x] ✅ `https://mistiquetarot.com/sitemap.xml` enviado.
    - [x] ✅ **Reenviado el 22-12-2026** (485 URL: el blog en 5 idiomas, las 395 páginas de significados y las secundarias). Cuando se publique el cambio del 22-12-2026 serán 486, con la raíz `/`. No hace falta reenviarlo: Google vuelve a leerlo solo.
    - [x] ~~`https://app.mistiquetarot.com/sitemap.xml`~~ Ya no hace falta: desde el 22-12-2026 va vacío, porque las guías de la app ya no se indexan ([ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md) §3). Si estaba enviado, puedes dejarlo o quitarlo.
  - **Indexación:** en *Inspección de URLs*, solicita la indexación de las páginas clave. Hay un cupo de unas 10 al día; el orden de cada día está en la [auditoría técnica](AUDITORIA-SEO-TECNICA.md#4-plan-de-indexación) (§4). Las 390 cartas las encuentra Google solo, desde el índice y el sitemap.
  - **Cuando la app esté publicada con el cambio del 22-12-2026:** inspecciona `https://app.mistiquetarot.com/es/tarot-si-o-no/`. Debe decir que redirige al blog: así Google lo ve antes.
  - **A las 2–4 semanas:** revisa *Indexación de páginas* y dime si hay páginas excluidas.
- [ ] **Bing Webmaster Tools:** ahora es [M28](#m28), junto con IndexNow.

---

## Dominio y correo (Porkbun)

### M10
- [ ] **Probar `hola@mistiquetarot.com`.**
  - **Situación:** el MX es el reenvío de Porkbun (`fwd1/fwd2.porkbun.com`). Esa dirección sale en contacto y en todos los textos legales.
  - **Prueba:** comprueba en *Email Forwarding* adónde reenvía y mándale un correo desde otra cuenta.

### M11
- [ ] **Poder responder como `hola@` y añadir DMARC.**
  - **Responder:** el reenvío no permite enviar. Necesitas un buzón con SMTP (Zoho Mail gratis, Google Workspace o el correo de Porkbun) y *Enviar como* en Gmail. Si añades un proveedor, inclúyelo en el **único** registro SPF que debe haber.
  - **DMARC:** no hay ninguno. Crea un TXT en `_dmarc.mistiquetarot.com` con `v=DMARC1; p=none; rua=mailto:<tu buzón>`. Empieza con `p=none` y, cuando los informes salgan limpios, pasa a `quarantine`. Gmail y Yahoo lo exigen para envíos masivos, así que hará falta para la newsletter.

---

## Legal

### M13
- [ ] **Rellenar los datos del titular** en `src/config/site.ts` → `owner`: NIF/CIF, domicilio y registro mercantil si es sociedad. O pásamelos y los pongo yo. Mientras estén vacíos, el aviso legal no los muestra.
  - Si «VD Digital Solutions» es un nombre comercial y no una sociedad, el aviso legal debe llevar tu nombre y NIF de autónomo. Confírmalo con el abogado.

### M14
- [ ] **Revisión de los textos legales por un abogado** (`src/content/legal/es.ts` primero, después las traducciones).
  - **Puntos a revisar:**
    - desistimiento y prueba gratis (M12)
    - edad mínima
    - transferencias internacionales (Google, Stripe, Vercel, PostHog)
    - modo de consentimiento de GA4 (M32)
    - lo añadido el 21-12-2026 a privacidad y cookies (W36): registro de actividad de la app, preguntas de la bienvenida (con su base legal), fecha de nacimiento en la cuenta, Google Tag Manager, publicidad y almacenamiento de sesión
    - y después (W37): guardamos el importe y la fecha de cada cobro y reembolso de Stripe, y la fila `mistique_offer` de la política de cookies
    - la oferta de inauguración (W37): las condiciones de la prueba gratis en la ventana y que no tenga fecha de fin
    - newsletter (M16)
  - **Después:** actualiza `legalUpdated` en `src/config/site.ts`.

### M15
- [ ] **Contratos de encargado de tratamiento (DPA) y registro de actividades.**
  - **Contratos que aceptar:**
    - Firebase/Google Cloud: *Configuración del proyecto → Privacidad de datos*
    - GA4: *Configuración de la cuenta → Términos de tratamiento de datos*
    - Vercel: su DPA
    - PostHog: si lo usas
  - **Registro de actividades:** un documento sencillo con el registro del art. 30 del RGPD (qué datos, para qué, quién los trata y cuánto tiempo se guardan).

---

## Newsletter

### M16
- [ ] **Elegir la herramienta de envío** (Brevo, MailerLite, Mailchimp…).
  - **Pasos:**
    - Importa el CSV de `/admin/#newsletter`.
    - Activa el doble opt-in.
    - Pon el enlace de baja en cada envío.
    - Dime cuál es para añadirla como encargado en la política de privacidad (→ W11).
  - **Compromiso:** la página promete «la luna del mes», así que haz al menos un envío al mes.

---

## App (repo `arcana`)

Esto se hace en el repo de la app. Puedo hacerlo yo en una sesión sobre ese repo si me lo pides.

### M17
- [x] **Respetar la cookie `mistique_consent`.** ✅ Hecho en la app (`src/services/consent.ts`, comprobado el 21-12-2026): la lee y la escribe con el mismo formato y versión, y no mide nada sin `a: true`.
  - Si cambias `CONSENT_VERSION` en la landing (`src/lib/consent.ts`), cambia también `VERSION` en la app, o volverá a preguntar.

### M33
- [ ] **Rellenar los 30 días anteriores de métricas y traer el historial de Stripe** (→ W36, W37).
  - **Situación (21-12-2026):** el servidor de la app ya está desplegado (funciones, reglas e índices; `ADMIN_EMAILS` puesto). Pero el cálculo nocturno aún no ha corrido nunca, así que no hay ningún día en `metricsDaily`: por eso «Analíticas» salía vacía. Tampoco hay copia de los cobros anteriores al despliegue.
  1. En `/admin/#analiticas` → «Rellenar días…», del día 30 antes a ayer → *Calcular*. Con lo que el servidor ya guardaba salen usuarios activos, cuentas nuevas, activación y retención; sesiones, pantallas y embudo empiezan el 21-12-2026, cuando se publicó la medición de la app.
  2. En `/admin/#finanzas` → «Traer historial de Stripe». Copia suscripciones, cobros y reembolsos (de prueba y reales) sin generar avisos. Se puede repetir sin duplicar nada.
  - **Hecho cuando:** «Analíticas» enseña las cifras de ayer y, a la mañana siguiente, un día más sin tocar nada; «Finanzas» enseña los cobros que ves en Stripe.

### M34
- [ ] **Añadir 3 eventos al webhook de Stripe** (→ W37). En [dashboard.stripe.com](https://dashboard.stripe.com) → *Desarrolladores → Webhooks* → el destino de `stripeWebhook` → *Editar destino* → *Eventos*. Hazlo en el modo de prueba y, si ya tienes destino en el modo real, también allí.
  - `invoice.paid`: guarda cada cobro y avisa en el panel de la compra o la renovación.
  - `invoice.payment_failed`: avisa de un cobro fallido.
  - `charge.refunded`: guarda el reembolso y avisa.
  - Sin ellos las suscripciones siguen funcionando, pero «Finanzas» no recibe cobros nuevos y no llegan esos avisos (los de pruebas y cancelaciones sí, porque salen de los eventos de suscripción que ya tienes).
  - **Comprobar:** en el modo de prueba, haz una compra con la tarjeta `4242 4242 4242 4242`: en `/admin/#avisos` sale «Prueba gratis…» o «Nueva suscripción…» en unos segundos.

### M18
- [ ] **Avisarme si cambias `recomputePremium`** (`functions/src/entitlements.ts`). El panel `/admin/` tiene una copia que debe dar exactamente el mismo resultado.

### M23
- [x] **Poner `SITE_URL` en el build de la app.** ✅ Comprobado el 15-12-2026: el canonical ya es `https://app.mistiquetarot.com/…`. (Las cartas ya no se sirven desde la app, pero `SITE_URL` sigue fijando el canonical de sus guías: déjala como está.)
  - **Situación (comprobado el 15-12-2026):** las páginas de significados de `app.mistiquetarot.com` (`/es/tarot/el-loco/`…) llevan el canonical a `https://mistique.example.com/…`. Google puede no indexarlas o atribuirlas a otro dominio.
  - **Causa:** `scripts/build-seo.ts` de la app lee `SITE_URL` del entorno o de `.env`, y si no existe usa `https://mistique.example.com`.
  - **Qué:** añade `SITE_URL=https://app.mistiquetarot.com` a las variables del proyecto de la app en Vercel (y a su `.env` local), vuelve a desplegar y comprueba el canonical de una carta.
  - **Puedo hacerlo yo** en una sesión sobre el repo de la app si me lo pides.

### M24
- [ ] **Si cambias la frase de una tirada en la app, avísame.**
  - Las tarjetas de «Tiradas» de la landing usan la frase de cada tirada de la app (`spreads.<id>.description` en `src/i18n/ui/<idioma>.ts`), copiada en `spreads.desc` de los diccionarios. (Las tiradas gratis de la landing se retiraron el 16-12-2026: se hacen en la app.)

---

## Contenido y marca

### M19
- [ ] **Redes sociales:** si creas Instagram, TikTok o Pinterest, pásame las URL (→ W19: pie y `sameAs`).
  - Para el SEO, empieza por **Pinterest**: un pin por carta y por artículo, enlazando a su página, trae visitas durante años. Ver [ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md) §8.

### M20
- [ ] **Reseñas reales** (con permiso) para una sección de testimonios (→ W20).
  - La valoración media en JSON-LD solo debe ponerse con reseñas verificables.

### M21
- [ ] (Opcional) **Capturas reales de la app** en cada idioma, si quieres sustituir las maquetas del móvil y del diario (→ W21).

### M25
- [ ] **Validar las palabras clave con datos reales** ([ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md) §4–5).
  - **Por qué:** el mapa y el calendario están ordenados por cercanía a la app, no por volumen de búsqueda: no hay cifras inventadas.
  - **Cómo:** Google Ads → *Herramientas → Planificador de palabras clave → Obtener el volumen de búsqueda y las previsiones*. Es gratis con una cuenta de Ads, sin campaña activa; sin gasto da rangos («100–1.000»), suficientes para ordenar. Ubicación: España (añade México, Argentina o Colombia si quieres Latinoamérica). Idioma: español. Pega las búsquedas de la tabla §4 y descarga el CSV.
  - Pásame el CSV y reordeno el calendario.
  - Pasadas unas semanas, los datos de verdad están en Search Console (*Rendimiento → Consultas*).

### M26
- [ ] **Leer los 8 artículos del blog** (enlaces en [ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md) §1). Si ya leíste los 4 primeros, empieza por los del 18-12-2026: arcanos menores, cartas invertidas, tarot para principiantes y qué preguntar al tarot.
  - **Traducciones (19-12-2026):** las 8 guías están también en inglés, portugués, francés e italiano. Si conoces a alguien nativo de alguno de esos idiomas, que lea al menos la del sí o no y la de la carta del día: son las que más tráfico pueden traer.
  - Salen con la marca. Revisa el tono y dime si algo no encaja con cómo quieres hablar del tarot: lo cambio en todos.
  - Lo que dicen de la app está comprobado en su código: qué es gratis, una consulta al día y cómo sale la carta del día (16-12-2026); el 28 % de cartas invertidas, el sí o no al revés, los temas y plazos de la consulta y la tirada de cada tema (18-12-2026). Si cambias algo de eso en la app, avísame.

### M27
- [x] **Decidir dónde viven las páginas de significados** (→ W25, [ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md) §3). ✅ Elegida la A el 16-12-2026 y hecha: las 395 páginas están en `mistiquetarot.com/xx/tarot/` y la app redirige las antiguas con un 301.
  - **A (recomendada):** en `mistiquetarot.com/xx/tarot/`, generadas en el build de la landing con los textos de la app, y con redirección 301 desde `app.mistiquetarot.com/xx/tarot/*`. Suman autoridad con el blog y la portada.
  - **B:** un *rewrite* de Vercel que sirva las de la app bajo el dominio principal. Menos trabajo, pero las dos webs quedan acopladas.
  - **C:** dejarlas en el subdominio. Funciona, pero lo que ganen no ayuda a la landing.
  - **Cuanto antes, mejor:** mientras Google no las ha indexado, moverlas no cuesta nada.

---

## Buscadores y asistentes con IA

Contexto y por qué de cada tarea: [ESTRATEGIA-SEO.md](ESTRATEGIA-SEO.md) §10 y W32 de [CHECKLIST-WEB.md](CHECKLIST-WEB.md).

### M28
- [ ] **Dar de alta la web en Bing y avisar por IndexNow** (→ W32). El primer aviso por IndexNow ya está enviado (19-12-2026, 439 URL, `200 OK`), y el segundo, con lo publicado después (23-12-2026, 68 URL, `200 OK`): falta el alta en Bing.
  - **Por qué:** Bing alimenta a Copilot, a DuckDuckGo y a la búsqueda de ChatGPT. Si Bing no conoce la web, esos asistentes tampoco.
  - **Alta (5 min):** [Bing Webmaster Tools](https://www.bing.com/webmasters) → *Importar desde Google Search Console*: verifica el dominio y trae los sitemaps. Comprueba en *Sitemaps* que está `https://mistiquetarot.com/sitemap.xml`.
  - **IndexNow, la primera vez:** cuando Vercel haya publicado W32, abre `https://mistiquetarot.com/63546dd7b73f44ae9e19943678284a34.txt` (debe enseñar esa misma clave) y, en la carpeta de la landing, ejecuta `npm run indexnow -- --all`. Debe responder `200` o `202`. ✅ Hecho el 19-12-2026. La primera vez respondió `403 SiteVerificationNotCompleted` y, dos minutos después, `200`: es normal mientras IndexNow comprueba la clave.
  - **Después:** con cada artículo o cambio importante, `npm run indexnow -- <rutas>` (paso «Al publicar» de la plantilla, ESTRATEGIA-SEO §6). No reenvíes lo que no ha cambiado.
  - **Hecho cuando:** Bing marca el sitemap como procesado y, pasados unos días, `site:mistiquetarot.com` en bing.com devuelve páginas.

### M29
- [ ] **Medir las visitas que llegan desde asistentes con IA.**
  - **GA4:** *Administrar → Visualización de datos → Grupos de canales*. Copia el grupo predeterminado y añade un canal «Asistentes IA» **por encima de Referral**, con la condición *Fuente* que coincide con la expresión regular `chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai`.
  - **Una vez al mes (10 min):** las 5 preguntas de ESTRATEGIA-SEO §10 en ChatGPT, Perplexity, Gemini y Copilot. Anota si citan a Mistique y qué página. Pásame lo que veas y ajusto las páginas que no salen.

### M30
- [ ] (Opcional) **Decidir si los modelos de IA pueden entrenar con los textos de la web.**
  - **Hoy sí**, como antes de W32: `robots.txt` deja entrar a `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended` y `CCBot`.
  - **Si prefieres que no**, dímelo y les cierro la puerta. No afecta a las búsquedas: Google Search, AI Overviews y la búsqueda de ChatGPT usan otros rastreadores. A favor y en contra: ESTRATEGIA-SEO §10.

### M31
- [ ] **Datos para la página «Sobre Mistique»** (→ W33).
  - Unas notas bastan: quién hay detrás y por qué existe Mistique, quién escribe los significados y cómo, y de dónde salen las barajas históricas.
  - Si quieres que los artículos lleven firma, dime el nombre (o seudónimo) y una línea de presentación.
  - Con eso la escribo en los 5 idiomas, la enlazo en el pie y la añado a los datos estructurados.

---

## Tu ordenador

### M22
- [ ] **Liberar espacio en C:** quedan unos 400 MB.
  - En este proyecto puedes borrar `.next/` (160 MB) y `out/` (42 MB) sin miedo: se regeneran con `npm run build`.
