# Landing page — Mistique

> **Documento histórico (brief original).** Varias cosas de aquí ya no existen en el producto ni deben volver
> a la web: apps de App Store y Google Play, «mantén pulsada» la carta con campana, escudos lunares, misiones,
> niveles, logros, polvo de estrellas y «sin registro». La fuente de verdad son los diccionarios
> (`src/i18n/dictionaries/`) y la app. Lo pendiente está en `docs/CHECKLIST-WEB.md`.

Brief completo para diseñar y construir la landing de **Mistique — tarot diario**: objetivo, estructura sección a sección, textos listos para usar, dirección visual, SEO y medición.

---

## 1. Objetivo

| | |
|---|---|
| **Conversión principal** | Descargar la app (App Store / Google Play) |
| **Conversión secundaria** | Abrir la versión web y sacar la carta del día sin registrarse |
| **Público** | Personas de 18–40 años interesadas en tarot, astrología y autoconocimiento; desde curiosas hasta practicantes que ya tienen baraja física |
| **Promesa** | Un ritual diario de un minuto, bonito y sin IA: 78 cartas con significados escritos a mano, en tu idioma |
| **Idiomas** | es (referencia), en, pt-BR, fr, it — misma estructura en `/es/`, `/en/`, `/pt/`, `/fr/`, `/it/` |

### Diferenciadores (lo que hay que repetir)

1. **Sin IA.** Cada carta tiene significados propios: derecho, invertido, amor, trabajo y consejo.
2. **Un ritual, no un buscador.** La carta del día se revela manteniéndola pulsada: halo, vibración y campana.
3. **Barajas históricas reales.** Rider-Waite-Smith de 1909, Marsella de Jean Dodal (c. 1701), piamontés de 1865 y parisino de c. 1600, a partir de escaneos de la BnF.
4. **Te hace volver.** Rachas con escudos lunares, misiones, grimorio coleccionable, logros y fase lunar real.
5. **Gratis de verdad.** La carta del día y varias tiradas son gratis; Mistique+ añade profundidad.

---

## 2. Estructura

Una sola página, scroll vertical, mobile-first. Orden:

1. Barra superior
2. Hero
3. Prueba social / sellos
4. El ritual (cómo funciona)
5. Tiradas
6. Barajas
7. Volver cada día (gamificación)
8. Diario y estadísticas
9. Mistique+ (planes)
10. Preguntas frecuentes
11. CTA final
12. Pie

---

## 3. Secciones y textos

### 3.1 Barra superior

- Logo (icono `assets/images/icon.png` + "Mistique" en *Instrument Serif*).
- Enlaces ancla: **El ritual · Tiradas · Barajas · Mistique+ · Significados** (este último a `/es/tarot/`, el índice SEO ya generado).
- Selector de idioma.
- Botón: **Descargar**. En móvil, la barra se reduce a logo + botón.

### 3.2 Hero

> **Titular:** Tu carta del día, cada día.
>
> **Subtítulo:** Pregunta a las cartas por el amor, el trabajo o lo que está por venir, y recibe una lectura clara. 78 cartas con significados escritos a mano, sin IA.
>
> **CTA principal:** Descargar gratis → (badges App Store y Google Play)
>
> **CTA secundario:** Saca tu carta en la web →
>
> **Microtexto:** Gratis · Sin registro · En español, inglés, portugués, francés e italiano

**Visual:** un móvil con la pantalla *Hoy* y la carta boca abajo. Al entrar en pantalla, la carta gira y se revela (respetando `prefers-reduced-motion`). Fondo: cielo nocturno con estrellas muy sutiles.

**Detectar plataforma:** en iOS mostrar solo el badge de App Store primero; en Android, el de Google Play; en escritorio, los dos + QR.

### 3.3 Prueba social

Franja fina bajo el hero. Mientras no haya reseñas, usar datos del producto:

- **78** cartas · **5** idiomas · **6** barajas · **10** tiradas
- Cuando haya datos: valoración media en tiendas y nº de cartas reveladas.

### 3.4 El ritual

> **Título:** Un minuto al día para ti
>
> **Entradilla:** Mantén pulsada la carta. Siente cómo crece el halo, la vibración y la campana. Y descubre lo que te dice hoy.

Tres pasos en columna (móvil) o fila (escritorio), cada uno con captura o animación corta:

| Paso | Título | Texto |
|---|---|---|
| 1 | **Respira** | Abre Mistique y piensa en tu pregunta. |
| 2 | **Revela** | Mantén pulsada la carta hasta que se dé la vuelta. |
| 3 | **Reflexiona** | Lee su significado, su consejo y la fase de la luna. Guárdalo en tu diario o compártelo. |

Nota de confianza: *Tu carta del día es solo tuya: es la misma durante todo el día, aunque vuelvas a abrir la app.*

### 3.5 Tiradas

> **Título:** Una tirada para cada pregunta

Carrusel horizontal de tarjetas (deslizable en móvil):

| Tirada | Cartas | Etiqueta |
|---|---|---|
| Sí o no | 1 | Gratis |
| Pasado, presente, futuro | 3 | Gratis |
| Mente, cuerpo, espíritu | 3 | Gratis |
| El camino | 4 | Gratis |
| Tirada del corazón | 5 | Gratis |
| Ciclo lunar | 4 | Mistique+ · solo en luna llena y nueva |
| Encrucijada | 5 | Mistique+ |
| Herradura | 7 | Mistique+ |
| Cruz Celta | 10 | Mistique+ |
| Rueda del año | 12 | Mistique+ |

> Datos de `shared/spreads.ts`. Si cambian las tiradas, actualizar esta tabla.

Microtexto: *Las cartas se barajan con aleatoriedad criptográfica en nuestros servidores.*

### 3.6 Barajas

> **Título:** Barajas originales e históricas
>
> **Entradilla:** Elige entre dos barajas dibujadas para Mistique o tira con escaneos de barajas de hace siglos.

Galería con una carta representativa de cada baraja (usar `docs/baraja.jpg` y `docs/barajas-historicas.jpg` como referencia; exportar cartas sueltas con `npm run cards`):

- **Celeste** — original · gratis
- **Clásica** — pergamino y pan de oro · gratis
- **Rider-Waite-Smith (1909)** — Mistique+
- **Marsella — Jean Dodal (c. 1701)** — Mistique+
- **Piamontés — Solesio (1865)** — Mistique+
- **Parisino (c. 1600)** — Mistique+

Interacción: al pasar el ratón / tocar, la carta se inclina en 3D con reflejo (imitar `TarotCard.tsx`).

> Legal: no usar imágenes de ediciones modernas recoloreadas de Rider-Waite. Solo los escaneos de 1909 de `public/decks/`.

### 3.7 Volver cada día

> **Título:** Un hábito que brilla
>
> **Entradilla:** Cada día que vuelves, tu racha crece, tu grimorio se llena y desbloqueas nuevas recompensas.

Rejilla de 2×3 con icono fino (estilo `Icon.tsx`):

- **Rachas y escudos lunares** — Si un día no puedes entrar, un escudo protege tu racha.
- **Misiones diarias** — Tres pequeños retos cada día.
- **Grimorio** — Colecciona las 78 cartas a medida que te salen.
- **Niveles y logros** — Siete títulos y 17 logros por descubrir.
- **Luna real** — Recompensas dobles en luna llena.
- **Recordatorio** — Te avisamos a la hora que elijas.

### 3.8 Diario y estadísticas

> **Título:** Descubre tus patrones

Captura de `docs/novedades.jpg`. Texto: *Anota cómo te sientes con cada carta. Con el tiempo, Mistique te muestra qué palos dominan, qué cartas se repiten y cuántas salen invertidas.*

### 3.9 Mistique+

> **Título:** Mistique+
>
> **Entradilla:** Todo Mistique, sin límites.

Dos tarjetas: **Gratis** y **Mistique+** (destacada).

**Gratis**
- Carta del día con interpretación y consejo
- 2 tiradas al día
- Barajas Celeste y Clásica
- Racha, misiones, grimorio y logros

**Mistique+** (textos de `paywall.perks`)
- Consultas ilimitadas cada día
- Lectura detallada: ritmo, cielo, tu signo y dignidades
- Todas las tiradas: Cruz Celta, Herradura, Ciclo lunar…
- Tu cielo completo: cartas de nacimiento y carta del año
- 4 barajas históricas y 2 reversos exclusivos
- Diario, historial y estadísticas sin límite
- El doble de piedras y 3 piedras legendarias exclusivas
- x1,5 de polvo de estrellas y 1 escudo lunar al mes

Interruptor **Anual / Mensual** con la etiqueta *Ahorra X %*.

> **CTA:** Empezar 7 días gratis
>
> **Microtexto:** 7 días gratis en el plan anual, luego {precio} / año. Cancela antes y no pagas nada.

> Precios: no escribirlos a mano. Ponerlos desde la configuración de Stripe/RevenueCat o, como mínimo, en un único sitio editable por idioma y moneda.

### 3.10 Preguntas frecuentes

Acordeón. Marcar con datos estructurados `FAQPage`.

- **¿Mistique es gratis?** Sí. La carta del día, dos tiradas diarias y dos barajas son gratis para siempre. Mistique+ es opcional.
- **¿Las lecturas las escribe una IA?** No. Las 78 cartas tienen significados escritos a mano en cada idioma.
- **¿Necesito saber de tarot?** No. Cada carta explica su significado, en el amor y el trabajo, y te da un consejo. Hay un tutorial al empezar.
- **¿Tengo que crear una cuenta?** No. Puedes empezar al instante y, cuando quieras, guardar tu progreso con Apple, Google o email sin perder tu racha.
- **¿Puedo usarla en varios dispositivos?** Sí. Con tu cuenta, tu progreso y tu suscripción están en móvil y web.
- **¿Cómo cancelo Mistique+?** Desde los ajustes de la App Store / Google Play, o desde tu perfil si te suscribiste en la web.
- **¿Qué hacéis con mis datos?** Lo justo para que la app funcione. Puedes borrar tu cuenta y todos tus datos desde el perfil.
- **¿El tarot predice el futuro?** Mistique es una herramienta de entretenimiento y reflexión personal; no sustituye consejo profesional.

### 3.11 CTA final

> **Título:** Las cartas te esperan
>
> **Texto:** Descarga Mistique y revela tu primera carta hoy.
>
> **CTA:** badges App Store / Google Play + *Abrir en la web*

Fondo con la luna en su fase actual (calculable en el cliente con la misma lógica de `src/lib/astro.ts`).

### 3.12 Pie

- Significados de las cartas (`/es/tarot/`), Términos, Privacidad, Contacto, selector de idioma.
- © VD Digital Solutions.
- *Mistique es entretenimiento y reflexión personal; no sustituye consejo profesional.*
- Créditos de las barajas históricas: Bibliothèque nationale de France (Gallica), Wikimedia Commons, Tarotarium.

---

## 4. Dirección visual — "Observatorio"

La landing debe sentirse como la app: oscura, tranquila, con un único acento cálido. Sin modo claro.

### Color (de `src/theme/colors.ts`)

| Token | Valor | Uso |
|---|---|---|
| `night` | `#0D0F1F` | Fondo de página |
| `ink` | `#11132A` | Secciones alternas |
| `surface` | `#171A35` | Tarjetas |
| `surfaceRaised` | `#1F2345` | Tarjeta destacada (Mistique+) |
| `line` | `rgba(255,255,255,.10)` | Bordes |
| `gold` | `#E8CF9A` | Acento principal, CTA |
| `goldBright` | `#F7E9C6` | Hover del CTA |
| `onGold` | `#1B1630` | Texto sobre CTA |
| `lilac` | `#B9A7FF` | Progreso, rachas, detalles |
| `text` | `#F2EFFA` | Texto principal |
| `textSoft` | `#B4B0CC` | Texto secundario |
| `textMute` | `#7C7898` | Microtexto |

Colores de elemento (`ember`, `tide`, `air`, `moss`) solo para iconos de palos.

### Tipografía

- **Instrument Serif** — titulares, nombres de carta, citas. Grande y con aire (h1 ≈ 44–64 px).
- **Instrument Sans** — interfaz y lectura (16–18 px, interlineado 1.6).
- Servir las fuentes desde el propio dominio (`public/fonts/`), **no desde Google Fonts**, por RGPD.

### Forma y espaciado

- Radios: 8 / 14 / 20 / 28 px y píldora para botones (`Radii`).
- Escala de espacio: 4 / 8 / 12 / 16 / 24 / 32 / 48 px (`Space`); entre secciones 96–128 px en escritorio, 64 px en móvil.
- Ancho máximo de contenido: 1120 px; texto corrido: 640 px.

### Movimiento

- Estrellas de fondo con parpadeo lento; giro 3D de cartas al entrar en pantalla; inclinación con el cursor.
- Todo desactivado con `prefers-reduced-motion: reduce`.
- Nada de sonido automático.

### Imágenes

- Capturas en marcos de móvil reales (iPhone y Pixel), sacadas de la app en español y de cada idioma para su versión.
- Fuentes existentes: `docs/pantallas.jpg`, `docs/baraja.jpg`, `docs/barajas-historicas.jpg`, `docs/novedades.jpg`.
- Formato WebP/AVIF, `loading="lazy"` excepto el hero, `width`/`height` siempre definidos.

---

## 5. SEO y metadatos

- **Title (es):** Mistique — Tarot diario gratis: tu carta del día
- **Description (es):** Saca tu carta del día y haz tiradas de tarot gratis. 78 cartas con significados escritos a mano, barajas históricas y un ritual diario. Para iOS, Android y web.
- **Open Graph / Twitter:** imagen 1200×630 con la carta revelada sobre fondo `night` y el titular.
- `hreflang` entre los cinco idiomas + `x-default` (igual que las páginas de `npm run seo`).
- Datos estructurados: `MobileApplication` (con `operatingSystem`, `offers` a 0 €, `aggregateRating` cuando haya) y `FAQPage`.
- Enlazar desde la landing al índice de significados de cada idioma y desde cada página de carta de vuelta a la landing.
- Añadir la landing a `sitemap.xml` (`scripts/build-seo.ts`).
- Smart App Banner en iOS: `<meta name="apple-itunes-app" content="app-id=…">`.
- Objetivo de rendimiento: LCP < 2,5 s en 4G, CLS < 0,1, peso inicial < 300 KB sin contar imágenes diferidas.

---

## 6. Medición

Usar la misma analítica de la app (`src/services/analytics.ts`: PostHog y GA4).

| Evento | Cuándo |
|---|---|
| `landing_view` | Carga de página (con idioma, plataforma y UTM) |
| `landing_cta_click` | Clic en cualquier CTA (`cta`: `hero_store`, `hero_web`, `plans`, `final`…; `store`: `ios`/`android`/`web`) |
| `landing_section_view` | Cada sección vista al 50 % |
| `landing_faq_open` | Pregunta abierta (`id`) |
| `landing_lang_change` | Cambio de idioma |

Embudo a vigilar: `landing_view → landing_cta_click → app_open → daily_reveal`. Para unirlo, añadir UTM a los enlaces de tienda (`utm_source=landing&utm_content=<cta>`).

Pruebas A/B sugeridas (feature flags de PostHog): titular del hero, orden "Descargar" vs. "Saca tu carta en la web", y posición de la sección Mistique+.

---

## 7. Accesibilidad

- Contraste AA mínimo (el `textMute` solo para texto ≥ 14 px y no esencial).
- Navegación completa con teclado y foco visible en `gold`.
- `alt` descriptivo en capturas y cartas (p. ej. "La Estrella, baraja Celeste").
- Acordeón de FAQ con `<details>`/`<summary>` o ARIA correcto.
- Respetar `prefers-reduced-motion`.

---

## 8. Implementación

Recomendado: **HTML estático** generado junto al resto de la web pública en `scripts/build-seo.ts`, una página por idioma tomando los textos de `src/i18n/ui/<idioma>.ts` (añadir un bloque `landing`). Así:

- Google la indexa sin ejecutar JavaScript.
- Se despliega con `npm run deploy:web` en Firebase Hosting, como las páginas de cartas.
- `npm run check:i18n` vigila que los cinco idiomas tengan los mismos textos.

Ruta propuesta: la raíz `/` redirige por `Accept-Language` a `/es/`, `/en/`… y la app web se mantiene en su ruta actual. Revisar `firebase.json` (rewrites) para que no choquen.

### Checklist antes de publicar

- [ ] IDs reales de App Store y Google Play en los badges y en el Smart App Banner
- [ ] Precios conectados a una única fuente por moneda
- [ ] Capturas actualizadas en los cinco idiomas
- [ ] Términos y Privacidad publicados y enlazados
- [ ] Revisión legal de las barajas históricas en los mercados de lanzamiento
- [ ] `SITE_URL` configurado y landing en `sitemap.xml`
- [ ] Lighthouse ≥ 90 en rendimiento, accesibilidad y SEO (móvil)
- [ ] Eventos de analítica verificados en PostHog
