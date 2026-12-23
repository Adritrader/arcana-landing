# Estrategia de SEO y contenido — Mistique Tarot

Revisada el 22-12-2026. Cubre toda la web pública en `mistiquetarot.com`: la portada, el blog y las páginas de significados de las cartas, que hasta el 16-12-2026 estaban en la app (`app.mistiquetarot.com/xx/tarot/`, que ahora redirige).

**En una frase:** Mistique compite por búsquedas de tarot con contenido que explica lo que hace la app (la carta del día, las tiradas, los significados) y termina invitando a hacerlo en ella. Nada de herramientas gratis en la landing ni de artículos en masa.

**Lo primero que hay que hacer (tú):**
1. Pedir en Search Console la indexación de las páginas clave (el sitemap ya se reenvió el 22-12-2026): [M9](TAREAS-MANUALES.md#m9) y el orden en la [auditoría técnica](AUDITORIA-SEO-TECNICA.md#4-plan-de-indexación).
2. Validar las palabras clave de esta guía con datos reales: [M25](TAREAS-MANUALES.md#m25).
3. ~~Decidir si los significados pasan al dominio principal~~ ✅ Hecho el 16-12-2026: ver §3.
4. ~~Decidir qué pasa con las guías de la app~~ ✅ Decidido el 22-12-2026: salen de Google y todo el SEO queda en la web. Ver §3, «Las guías de la app».
5. Dar de alta la web en Bing (el aviso por IndexNow ya se envió el 19-12-2026): de Bing beben Copilot y la búsqueda de ChatGPT. [M28](TAREAS-MANUALES.md#m28) y §10.

---

## 1. Dónde estamos

### Lo que ya hay
- **Blog en los 5 idiomas** (`/es/blog/`, `/en/blog/`, `/pt/blog/`, `/fr/blog/`, `/it/blog/`) con las mismas 10 guías largas (de unas 1.000 a 2.000 palabras) en cada uno: 50 artículos. En español, 4 del 16-12-2026 y 4 del 18-12-2026; sus traducciones, del 19-12-2026. Las dos últimas (cartas de nacimiento y Marsella o Rider-Waite) salieron el 22-12-2026 en los 5 idiomas a la vez. Cada traducción tiene su slug en su idioma (`/en/blog/yes-or-no-tarot/`, `/fr/blog/tarot-oui-non/`…), usa los nombres de las cartas y de las tiradas de la app en ese idioma (en francés e italiano, los tradicionales: Le Bateleur, La Papesse, Il Papa…) y las cinco versiones se enlazan con hreflang. Debajo, las españolas:

  | Artículo | Búsqueda principal | Lleva a la app |
  |---|---|---|
  | [Carta del día del tarot: cómo leerla en cinco minutos](https://mistiquetarot.com/es/blog/carta-del-dia-tarot/) | carta del día tarot | Carta del día, racha y diario |
  | [Los 22 arcanos mayores del tarot](https://mistiquetarot.com/es/blog/arcanos-mayores-significado/) | arcanos mayores significado | Significados y consultas |
  | [Tirada de tres cartas: pasado, presente y futuro](https://mistiquetarot.com/es/blog/tirada-tres-cartas/) | tirada de tres cartas | Tiradas gratis (tres, mente, corazón) |
  | [Tarot sí o no: qué responde cada una de las 78 cartas](https://mistiquetarot.com/es/blog/tarot-si-o-no/) | tarot sí o no | Tirada de sí o no |
| [Los 56 arcanos menores del tarot](https://mistiquetarot.com/es/blog/arcanos-menores/) | arcanos menores | Significados y carta del día |
| [Cartas invertidas en el tarot](https://mistiquetarot.com/es/blog/cartas-invertidas-tarot/) | cartas invertidas tarot | Carta del día |
| [Tarot para principiantes: cómo empezar a leer las cartas](https://mistiquetarot.com/es/blog/tarot-para-principiantes/) | tarot para principiantes | Carta del día y diario |
| [Qué preguntar al tarot](https://mistiquetarot.com/es/blog/preguntas-al-tarot/) | qué preguntar al tarot | Consultas por tema |
| [Cartas de nacimiento del tarot](https://mistiquetarot.com/es/blog/cartas-de-nacimiento-tarot/) | cartas de nacimiento tarot (en inglés, *tarot birth card*) | «Tu cielo» (Mistique+) y la prueba de 7 días |
| [Tarot de Marsella o Rider-Waite](https://mistiquetarot.com/es/blog/tarot-marsella-rider-waite/) | tarot de marsella, rider waite | Barajas (2 gratis, 4 históricas con Mistique+) |

- Cada artículo enlaza a la página de significado de cada carta que nombra y a otros artículos. Termina con una invitación a la app, medida con `utm_campaign=blog` y `utm_term=<slug>` (y el evento `cta_click` con `location = blog`).
- **Datos que salen de la app, no copiados a mano:** los nombres de las 78 cartas, sus palabras clave y su respuesta de sí/no. `npm run sync:cards` los trae del repo de la app. Así el blog no puede contradecir a la app.
- **Técnico:**
  - una imagen para compartir de 1200×675 en cada artículo, con su carta y su título (`npm run og`, 23-12-2026): sirve también para Google Discover;
  - títulos ≤ 60 caracteres y descripciones ≤ 155 (las de la portada se recortaron para que Google no las corte);
  - canonical, hreflang, Open Graph;
  - datos estructurados: `BlogPosting`, `Blog` y `BreadcrumbList` en el blog, más `WebSite` en la portada;
  - el sitemap incluye el blog con su fecha de actualización real;
  - enlace «Blog» en el menú y el pie (solo en los idiomas que tienen artículos).
- **Los significados de las 78 cartas, en el dominio principal** (`/es/tarot/la-estrella/`, `/it/tarocchi/la-stella/`…): 395 páginas en 5 idiomas, con las mismas URL y los mismos textos que tenían en la app. Llevan `Article`, `BreadcrumbList` y hreflang, enlazan a las guías del blog y están en el sitemap de la web. Las URL antiguas de la app redirigen aquí con un 301.
- **La portada enseña el blog** (18 y 19-12-2026): la sección «Aprende a leer las cartas», antes de las preguntas frecuentes, muestra las 8 guías más recientes en miniatura (la carta de portada, el tiempo de lectura y el titular corto) y lleva al blog y a las 78 cartas. Está en los 5 idiomas.
- **Antes del 16-12-2026:** la portada en 5 idiomas con canonical, hreflang, `Organization`, `WebApplication` y `FAQPage`.
- **Preparada para buscadores y asistentes con IA** (17-12-2026): `robots.txt`, frase resumen en cada carta, `llms.txt` e IndexNow. Ver §10.

### Lo que falta
- **Google aún no conoce el sitio:** `site:mistiquetarot.com` no devolvía nada el 16-12-2026. Sin Search Console al día, todo lo demás tarda más.
- **No hay autoridad externa:** ni redes enlazadas (`sameAs` vacío) ni enlaces de otros sitios.
- **Las traducciones no las ha revisado nadie nativo.** Están escritas para cada mercado (no palabra por palabra) y comprobadas contra la app, pero conviene que alguien de cada idioma las lea ([M26](TAREAS-MANUALES.md#m26)).
- **Las búsquedas de los otros idiomas están sin validar** (§4, «En los otros idiomas»): [M25](TAREAS-MANUALES.md#m25).

### Con quién competimos (búsqueda de muestra, 16-12-2026)
Observado con un buscador desde EE. UU.: confírmalo con Google España en Search Console cuando haya datos.

| Búsqueda | Qué sale arriba | Hueco para Mistique |
|---|---|---|
| carta del día tarot | Periódicos con su tarot diario fechado y portales de horóscopos | Explicar cómo leerla y llevar la práctica a la app. No competir con «la carta de hoy» fechada de los periódicos |
| significado de una carta | Portales esotéricos grandes, Wikipedia, EcuRed | Páginas por carta mejor escritas y con amor, trabajo, sí/no e invertida en una sola página |
| tarot sí o no | Contenido patrocinado y webs de tiradas automáticas | Una tabla completa y honesta de las 78 cartas, con la regla de la invertida |
| tirada de tres cartas | Blogs de tarotistas y portales | Guía paso a paso con un ejemplo real y sus variantes |

---

## 2. Principios

1. **Contenido que lleva al producto.** Cada artículo explica algo que la app hace de verdad y termina invitando a hacerlo en ella. Si un tema no se puede unir a la app, va al final de la cola.
2. **La landing no hace tiradas.** Las tiradas se hacen en la app; el blog las explica. Así no se le quita valor al producto y no se compite con las webs de tiradas automáticas.
3. **Calidad antes que volumen.** Pocos artículos, largos, escritos para personas y revisados uno a uno. Google penaliza el contenido producido en masa sin valor propio, y en tarot hay mucho.
4. **Nada que no haga la app.** Cada dato sobre la app (qué es gratis, cuántas consultas, cómo sale la carta del día) se comprueba en su código antes de publicarlo.
5. **Entretenimiento y reflexión, sin promesas.** Nada de salud, dinero o asuntos legales presentados como predicción. El pie ya lleva el aviso; los textos no deben contradecirlo.
6. **Una búsqueda, una página.** Si dos páginas persiguen la misma búsqueda, Google elige una (o ninguna). La portada va a por «carta del día / tarot diario» con intención de *hacerlo*; el artículo, a por *cómo se lee*. Sus títulos son distintos a propósito.

---

## 3. Arquitectura

```
mistiquetarot.com/es/                    portada: marca, «lectura de tarot gratis», «carta del día»
mistiquetarot.com/es/blog/               índice de guías
mistiquetarot.com/es/blog/<tema>/        una guía por búsqueda
mistiquetarot.com/es/tarot/              índice de las 78 cartas (en italiano, /it/tarocchi/)
mistiquetarot.com/es/tarot/<carta>/      significado completo de cada carta
app.mistiquetarot.com/                   la app (sus pantallas no se indexan)
app.mistiquetarot.com/es/tiradas/…       guías de la app: tiradas, sí o no y signos (no se indexan desde el 22-12-2026, ver abajo)
```

**Enlaces internos (reglas):**
- **Blog → significados:** cada carta nombrada enlaza a su página. Hecho, con el prefijo `card:` en los textos.
- **Blog → blog:** cada artículo enlaza al menos a otros dos, en el texto y en «Sigue leyendo».
- **Significados → blog:** cada carta enlaza a dos guías en «Aprende más». Los arcanos mayores, a «Los 22 arcanos mayores» y «Tarot sí o no»; los menores, a «Los 56 arcanos menores» y «Cartas invertidas». En los 5 idiomas, cada uno con su versión de la guía. Hecho (W31).
- **Índice de significados → blog:** bajo cada grupo, una frase que lo explica y el enlace a su guía (mayores y menores). Hecho.
- **Portada → blog y significados:** menú, pie y la sección «Aprende a leer las cartas» antes de las preguntas frecuentes (hecho el 18-12-2026; en miniaturas desde el 19-12-2026). La sección muestra las 8 guías más recientes de su idioma, así que se actualiza sola al publicar.

### Los significados, en el dominio principal (W25, hecho el 16-12-2026)
- **Por qué:** las 395 páginas de significados son las que más búsquedas pueden atraer («la estrella tarot», «el colgado invertido»…). En `app.` su autoridad se quedaba en el subdominio; en `mistiquetarot.com` suman con el blog y la portada. Se movieron antes de que Google las indexara, así que el cambio no cuesta nada.
- **Cómo:** la landing las genera en su build. `npm run sync:cards` copia de la app los textos, las correspondencias y las imágenes de cada carta. Los textos se siguen escribiendo en la app: si cambian, se vuelve a lanzar el script y se sube el resultado.
- **Redirección:** la app responde con un 301 de `app.mistiquetarot.com/xx/tarot/*` a la misma ruta en `mistiquetarot.com` (en `vercel.json` del repo de la app). Su `sitemap.xml` ya no las lista (del 17 al 22-12-2026 solo llevó sus 120 guías; desde entonces va vacío, §3), y las guías enlazan a las cartas directamente en `mistiquetarot.com`.

### Las guías de la app: fuera de Google (decidido el 22-12-2026)
**Decisión:** todo el contenido para buscadores vive en `mistiquetarot.com`. En la app (repo `arcana`, pendiente de publicar):
- Las 10 guías que chocaban con el blog redirigen con un 301 a su artículo, en los 5 idiomas: el sí o no (`/es/tarot-si-o-no/` → [`/es/blog/tarot-si-o-no/`](https://mistiquetarot.com/es/blog/tarot-si-o-no/)) y pasado, presente, futuro (`/es/tiradas/pasado-presente-futuro/` → [`/es/blog/tirada-tres-cartas/`](https://mistiquetarot.com/es/blog/tirada-tres-cartas/)). Están en el `vercel.json` de la app.
- Las otras 110 siguen en la app para quien las use, pero con `noindex, follow` (`scripts/build-seo.ts`).
- Su `sitemap.xml` va vacío y su `robots.txt` ya no lo anuncia.

Con eso, las semanas 3, 5, 6, 8 y 9 del calendario (§5) quedan libres para el blog. Cuando se escriba una de ellas, conviene redirigir a ese artículo la guía de la app sobre el mismo tema, igual que las 10 de arriba.

**Por qué (lo que pasaba):** desde el 17-12-2026 la app publicaba en su subdominio 120 páginas indexables (24 por idioma): las 9 tiradas explicadas (`/es/tiradas/…`), el tarot sí o no (`/es/tarot-si-o-no/`) y el tarot de cada signo (`/es/tarot-y-zodiaco/…`). Chocan con esta estrategia:
- **Compiten con el blog.** `app.mistiquetarot.com/es/tarot-si-o-no/` tiene el mismo título que [el artículo del blog](https://mistiquetarot.com/es/blog/tarot-si-o-no/). Si dos páginas de la misma marca persiguen la misma búsqueda, Google suele quedarse con una y la otra no aparece. Las tiradas y los signos coinciden además con las semanas 3, 5, 6, 8 y 9 del calendario (§5).
- **Reparten la autoridad.** Es el mismo motivo por el que los significados pasaron al dominio principal (W25).

Las opciones eran pasarlas a la landing, como se hizo con las cartas, o dejarlas en la app y quitar del calendario los temas que ya cubrían. Se eligió sacarlas de Google y escribir esos temas en el blog.

---

## 4. Mapa de palabras clave (español)

Las búsquedas son las de intención clara en cada tema, **sin volumen inventado**. Hay que validarlas con Keyword Planner o con Search Console (M25) y reordenar el calendario con esos datos.

| Grupo | Búsquedas | Página que las cubre | Estado |
|---|---|---|---|
| Marca | mistique tarot, mistique tarot app (en Search Console también salen «mystique tarot» y «tarot místico») | Portada | ✅ |
| Lectura gratis | lectura de tarot gratis, tirada de tarot gratis, lectura de cartas, tarot online gratis | Portada: título y descripción desde el 22-12-2026 (la lectura se hace en la app: carta del día y 1 consulta al día con las 5 tiradas básicas, con cuenta gratuita) | Título ✅ |
| Carta del día | carta del día tarot, tarot del día, tarot diario, carta del tarot de hoy | Portada (hacerlo) + [artículo](https://mistiquetarot.com/es/blog/carta-del-dia-tarot/) (cómo leerla) | ✅ |
| Significado de cada carta | «<carta> tarot», «<carta> significado», «<carta> invertida», «<carta> amor», «<carta> sí o no» | Páginas de significados (`/es/tarot/<carta>/`) | ✅ |
| Arcanos | arcanos mayores, arcanos mayores significado, 22 arcanos | [Artículo](https://mistiquetarot.com/es/blog/arcanos-mayores-significado/) | ✅ |
| | arcanos menores, significado de los palos del tarot, figuras de la corte | [Artículo](https://mistiquetarot.com/es/blog/arcanos-menores/) (las figuras, en una sección; la semana 12 las amplía) | ✅ |
| Sí o no | tarot sí o no, cartas del tarot que dicen sí, carta invertida sí o no | [Artículo](https://mistiquetarot.com/es/blog/tarot-si-o-no/) | ✅ |
| Tiradas | tirada de tres cartas, tarot pasado presente futuro | [Artículo](https://mistiquetarot.com/es/blog/tirada-tres-cartas/) | ✅ |
| | tirada del amor, tirada cruz celta, tirada de la herradura, tirada para tomar una decisión, tirada mente cuerpo espíritu, tirada del año | Una guía por tirada (calendario) | Falta |
| Aprender | cómo leer el tarot, tarot para principiantes, cómo leer cartas invertidas, qué preguntar al tarot | [Principiantes](https://mistiquetarot.com/es/blog/tarot-para-principiantes/), [invertidas](https://mistiquetarot.com/es/blog/cartas-invertidas-tarot/) y [preguntas](https://mistiquetarot.com/es/blog/preguntas-al-tarot/) | ✅ |
| Luna | tirada de luna llena, tirada de luna nueva, tarot y fases de la luna | Calendario (la tirada Ciclo lunar de la app solo se abre en luna llena y nueva) | Falta |
| Astrología y tarot | arcano de mi signo, tarot y zodiaco, carta de nacimiento tarot, carta del año tarot | Cartas de nacimiento y del año: [artículo](https://mistiquetarot.com/es/blog/cartas-de-nacimiento-tarot/) (22-12-2026). Arcano del signo: calendario, semana 8 | Nacimiento ✅ · Signo: falta |
| Barajas e historia | tarot Rider-Waite, tarot de Marsella, diferencias entre Marsella y Rider-Waite, historia del tarot | [Artículo](https://mistiquetarot.com/es/blog/tarot-marsella-rider-waite/) (22-12-2026). Historia del tarot: falta | Barajas ✅ · Historia: falta |

### En los otros idiomas
Son los equivalentes a validar en cada mercado, no traducciones literales. Cada idioma tiene su forma de buscar.

| | Inglés | Portugués (Brasil) | Francés | Italiano |
|---|---|---|---|---|
| Lectura gratis (título de la portada desde el 22-12-2026) | free tarot reading, card reading, read my cards | leitura de tarô grátis, tarô grátis | tirage de tarot gratuit | tarocchi gratis, lettura tarocchi gratis |
| Carta del día | tarot card of the day, daily tarot | carta do dia tarô, tarô do dia | carte du jour tarot, tirage du jour | carta del giorno tarocchi |
| Sí o no | yes or no tarot | tarô sim ou não | tarot oui non | tarocchi sì o no |
| Tres cartas | three card tarot spread | tiragem de três cartas | tirage en 3 cartes | stesa a tre carte |
| Arcanos mayores | major arcana meanings | arcanos maiores significado | arcanes majeurs signification | arcani maggiori significato |

---

## 5. Calendario de contenidos

**Ritmo:** un artículo nuevo a la semana, en los 5 idiomas a la vez (el blog ya está entero en los 5). Cada artículo se escribe sobre lo que hace la app y se comprueba contra su código antes de publicarse.

**Estado (22-12-2026):** hechas las semanas 1, 2, 4, 7, 10 y 11 (las dos últimas, el 22-12-2026 en los 5 idiomas). Desde el 22-12-2026 las guías de la app ya no se indexan (§3), así que las semanas 3, 5, 6, 8 y 9 ya se pueden escribir, igual que la 12. Las 8 guías ya están traducidas al inglés, portugués, francés e italiano (19-12-2026).

| Sem. | Artículo (búsqueda principal) | Lleva a | Por qué en este orden |
|---|---|---|---|
| 1 ✅ | Arcanos menores: los 56 y lo que cuenta cada palo (*arcanos menores*) | Significados | Cierra el grupo de los arcanos con el que ya hay |
| 2 ✅ | Cartas invertidas: cómo leerlas sin agobiarte (*cartas invertidas tarot*) | Consultas | Duda muy común; la app las usa (algo más de 1 de cada 4) |
| 3 | Tirada del amor paso a paso (*tirada del amor*) | Tirada del corazón (gratis) | Tema con mucha demanda y tirada gratis en la app |
| 4 ✅ | Cómo hacer preguntas al tarot (*qué preguntar al tarot*) | Consultas | Mejora todas las lecturas; enlaza con todo |
| 5 | La Cruz Celta explicada (*tirada cruz celta*) | Mistique+ | La tirada más buscada; lleva al plan de pago |
| 6 | Tirada de luna llena y luna nueva (*tirada luna llena*) | Ciclo lunar (Mistique+) | Contenido de temporada: publicar unos días antes de una luna llena |
| 7 ✅ | Tarot para principiantes: por dónde empezar (*tarot para principiantes*) | Carta del día | Puerta de entrada al blog |
| 8 | Tu arcano según tu signo (*tarot y zodiaco*) | «Tu cielo» | Cruza dos públicos: tarot y astrología |
| 9 | Tirada de la herradura (*tirada de la herradura*) | Mistique+ | Otra tirada clásica de pago |
| 10 ✅ | Marsella o Rider-Waite: diferencias (*tarot de marsella*) | Barajas | Diferencia a Mistique: barajas históricas |
| 11 ✅ | Tus cartas de nacimiento y tu carta del año (*carta de nacimiento tarot*) | «Tu cielo» (Mistique+) | Muy compartible; buen tema para enero |
| 12 | Las figuras de la corte: sota, caballero, reina y rey (*figuras del tarot*) | Significados | Una de las dudas clásicas al aprender |

**Después de las 12 semanas:** decidir con los datos de Search Console. Si una guía ya tiene impresiones, se amplía; si una búsqueda aparece sin página, se escribe esa. También: tirada para decidir (Encrucijada), tirada del año y una guía por palo.

**Fechas que conviene aprovechar:** enero (carta del año, propósitos), San Valentín (tirada del amor) y cada luna llena y nueva (tirada lunar).

---

## 6. Plantilla de cada artículo

**Antes de escribir:**
- [ ] Una búsqueda principal y 3–4 relacionadas. Mira qué sale hoy en Google para esa búsqueda: el formato que gana (lista, guía, tabla) da pistas.
- [ ] Qué parte de la app enseña el artículo y qué es gratis y qué de pago (comprobado en el código).

**Al escribir:**
- [ ] **slug:** corto, en el idioma del artículo, sin fechas ni palabras vacías (`tirada-cruz-celta`).
- [ ] **metaTitle:** ≤ 60 caracteres, con la búsqueda al principio. Si cabe, el código añade « — Mistique Tarot».
- [ ] **title (H1):** puede ser más largo y más humano que el `metaTitle`.
- [ ] **description:** 120–155 caracteres; responde a lo que se busca, sin rodeos.
- [ ] **Introducción:** responde a la pregunta en las dos primeras frases y luego promete lo que viene. La primera frase tiene que entenderse sola y nombrar el tema («La tirada de sí o no es…», no «Esta tirada es…»): es la que citan Google y los asistentes con IA (§10).
- [ ] **Secciones (H2):** las dudas que la gente tiene sobre el tema (las de «Más preguntas» de Google).
- [ ] **Enlaces:** cada carta nombrada con `card:<id>`; al menos 2 artículos con `blog:<slug>`; un bloque `cta` al final.
- [ ] **Algo propio:** un ejemplo resuelto, una tabla o una plantilla que no tengan los demás.
- [ ] **Tono:** el de la app, cercano y sin dramatismo; nada de promesas.

**Al publicar:**
- [ ] El archivo va en `src/content/blog/<idioma>/<slug>.ts` y se suma al `index.ts` de esa carpeta (el orden de la lista es el del índice, a igual fecha).
- [ ] `npm run og`: genera la imagen para compartir del artículo (`public/og/blog/<idioma>/<slug>.jpg`). Repítelo si cambias su `metaTitle` o su `cover`.
- [ ] `npm run build` sin errores. Revisa la página en el móvil.
- [ ] En Search Console, *Inspección de URLs* → *Solicitar indexación*.
- [ ] Cuando Vercel lo haya publicado: `npm run indexnow -- /es/blog/<slug>/ /es/blog/` (avisa a Bing; ver §10).
- [ ] Si cambias algo importante más adelante, actualiza `updated`: es la fecha que lee el sitemap.

**Traducciones:** cada versión es un archivo en su idioma, con su propio slug, y se apunta en `GUIDES` (`src/content/blog/index.ts`), la tabla que une las cinco versiones de cada guía. El hreflang, el selector de idioma y los enlaces desde las cartas salen de ahí. Los nombres de cartas y tiradas, los de la app en ese idioma; en francés, espacio fino antes de «: ; ? !».

---

## 7. Técnico: pendiente

| Qué | Por qué | Quién |
|---|---|---|
| W23/W24: rendimiento real (Core Web Vitals) | Es factor de posicionamiento; el blog es estático y ligero, pero hay que medirlo | Yo, cuando haya tráfico |
| Revisar *Indexación de páginas* en Search Console | Detectar páginas excluidas o duplicadas | Tú (a las 2–4 semanas de M9) |

Ya está bien y no hay que tocarlo: export estático (rápido), URL limpias con barra final, `robots.txt` y sitemap, canonical y hreflang en todo el sitio, y una sola H1 por página. Revisado a fondo en la [auditoría técnica del 22-12-2026](AUDITORIA-SEO-TECNICA.md), que tiene el detalle y lo que queda pendiente.

---

## 8. Autoridad: que otros sitios hablen de Mistique

- **Pinterest primero.** En tarot funciona muy bien: cada carta es una imagen. Un pin por carta y por artículo, enlazando a su página, da tráfico durante años. La Rider-Waite-Smith de 1909, la que usa el blog, es de dominio público. Con las demás barajas, comprueba la licencia de cada imagen antes de publicarla.
- **Instagram y TikTok:** la carta del día cada mañana, en formato corto, con enlace en el perfil. Cuando existan, pásame las URL (M19) para el pie y el `sameAs`.
- **Menciones:** tarotistas, blogs de bienestar y podcasts. Puedes ofrecer contenido propio, como la tabla de sí/no o el calendario lunar, o una entrevista.
- **Directorios:** solo los de buena reputación, de apps web y de productividad o bienestar.
- **Prensa:** los periódicos publican tarot a diario. Hay hueco para una nota sobre las barajas históricas o los hábitos de reflexión diaria.
- **Nunca:** comprar enlaces, redes de blogs ni intercambios masivos. Google lo detecta y la penalización dura.

---

## 9. Cómo medirlo

**Search Console (desde M9):**
- Impresiones y clics de búsquedas que **no** incluyen la marca. Es el indicador principal del blog.
- Páginas indexadas frente a enviadas, por sitemap.
- CTR por página: un CTR bajo con buena posición indica que el título o la descripción no convencen, y se reescriben.

**GA4 (desde M32):**
- Visitas que entran por `/es/blog/*`.
- `cta_click` con `location = blog`, por página: qué artículo manda más gente a la app. Desde las cartas, `location = card_page`.
- En la app: cuentas nuevas que llegan con `utm_campaign=blog` (`utm_term` dice el artículo). El panel las cuenta por procedencia (`/admin/#analiticas`; en `/admin/#usuarios`, una por una).

**Revisión mensual (30 minutos):**
1. En Search Console, las búsquedas con impresiones pero sin clics. ¿Hay que ampliar o retitular algún artículo?
2. Búsquedas para las que no hay página: posible artículo nuevo.
3. Actualiza `updated` en lo que cambies.

**Expectativas:** en un dominio nuevo, lo normal es que el tráfico de búsqueda tarde meses, no semanas. Al principio, la señal buena es que las impresiones crezcan, aunque los clics sean pocos. Por eso conviene empezar ya y mantener el ritmo.

---

## 10. Buscadores y asistentes con IA

ChatGPT, Perplexity, Gemini, Copilot y Claude responden buscando en la web y citan las páginas que usan. Para que citen a Mistique, primero tienen que encontrarla y después tienen que poder sacar de ella una respuesta clara.

### De dónde sacan las páginas
- **Google** (AI Overviews, modo IA, Gemini) usa su índice de siempre: lo que no está en Google no sale. → Search Console ([M9](TAREAS-MANUALES.md#m9)).
- **Bing** alimenta a Copilot, a DuckDuckGo y a la búsqueda de ChatGPT. → Bing Webmaster Tools e IndexNow ([M28](TAREAS-MANUALES.md#m28)).
- **OpenAI, Anthropic y Perplexity** tienen además sus propios rastreadores (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`…). **No ejecutan JavaScript**: solo leen el HTML. El export estático se lo da todo, salvo lo que cambia al pulsar, como el precio mensual (por eso los precios van también en el JSON-LD).

### Lo que ya está hecho (17-12-2026)

| Qué | Dónde | Para qué |
|---|---|---|
| `robots.txt` nombra a los rastreadores de IA y les da permiso | `src/app/robots.ts` | Ya entraban con `*`; así queda claro y no depende de esa regla |
| `max-snippet:-1` y `max-image-preview:large` en todas las páginas públicas | `publicRobots` en `src/config/site.ts` | Google y Bing pueden citar el texto sin límite y enseñar la imagen grande |
| Frase «en pocas palabras» bajo el título de cada carta, en 5 idiomas | `meaningSummary` en `src/components/Meanings.tsx` | Responde arriba del todo qué significa, invertida y si es sí o no, con el nombre de la carta: se entiende sola si se cita |
| Fecha de revisión visible en cada carta | Mismo componente | La misma fecha que el JSON-LD y el sitemap |
| La marca, con nombre y logo, en el JSON-LD de cada carta y artículo; en la portada, también su titular | `src/lib/jsonld.ts` | Los asistentes leen las páginas de una en una: con solo el `@id`, el autor no tenía nombre |
| Los tres planes con precio en el JSON-LD de la portada | `src/app/[lang]/page.tsx` | El precio mensual no estaba en el HTML |
| La raíz `/` describe la web en los 5 idiomas | `src/app/(root)/page.tsx` | Sin JavaScript solo se veía «Mistique Tarot» y 5 enlaces |
| [`/llms.txt`](https://mistiquetarot.com/llms.txt): qué es Mistique, planes, tiradas, barajas y enlaces a lo importante | `src/lib/llms.ts` | Para los agentes que lo buscan. Sale de los diccionarios y de los datos de la app |
| `/<idioma>/llms-full.txt`: los 78 significados (y el blog, en español) en Markdown | `src/lib/llms.ts` | Todo el contenido en un archivo, sin menús ni scripts |
| Clave de IndexNow y `npm run indexnow` | `public/<clave>.txt`, `scripts/indexnow.ts` | Avisar a Bing de cada URL nueva o cambiada en minutos |

Los `llms*.txt` llevan `X-Robots-Tag: noindex` (`vercel.json`): son para agentes, y así los buscadores citan las páginas y no el texto duplicado. Se regeneran solos en cada build.

### Lo que más pesa (y no es código)
1. **Estar indexada en Google y en Bing** (M9, M28). Sin índice no hay cita, por bueno que sea el contenido.
2. **Que otros sitios hablen de Mistique** (§8). Los asistentes se fían de lo que repiten varias fuentes: menciones, reseñas, foros y prensa. Es lo que más cuesta y lo que más pesa.
3. **Contenido que se pueda citar:** una respuesta clara al principio, datos propios (tablas, cifras, ejemplos) y fechas reales. Es lo mismo que pide Google: no hay que escribir nada aparte «para la IA».

### Al escribir (además de la plantilla §6)
- La primera frase responde y nombra el tema; cada sección (H2) responde a una duda y se entiende fuera de la página.
- Datos concretos y propios: la tabla de sí o no, el número de cartas, un ejemplo resuelto. Lo vago no se cita.
- `updated` al día cuando cambie algo de verdad.

### Lo que no hace falta
- **Páginas o textos solo para bots.** Enseñar a los rastreadores algo distinto de lo que ve la gente se penaliza. Los asistentes citan las mismas páginas que Google.
- **Contar con `llms.txt` para posicionar.** Google ha dicho que no lo usa. Es una ayuda para los agentes que lo buscan; cuesta poco porque se genera solo.

### Entrenamiento de modelos: abierto por defecto
`robots.txt` deja entrar también a los rastreadores que **entrenan** modelos (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`). Ya era así con `*`.
- **A favor:** los modelos conocen la marca y sus textos aunque no busquen en la web.
- **En contra:** los significados escritos a mano pueden acabar en respuestas sin cita ni enlace.
- Cerrarlo no te saca de las búsquedas: `Google-Extended` no afecta a Google Search ni a AI Overviews, y `GPTBot` es distinto de `OAI-SearchBot`. Si prefieres cerrarlo, dímelo: [M30](TAREAS-MANUALES.md#m30).

### Cómo medirlo ([M29](TAREAS-MANUALES.md#m29))
- **GA4:** visitas que llegan de `chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com` o `claude.ai`. ChatGPT añade `utm_source=chatgpt.com` a los enlaces que cita.
- **Prueba a mano, una vez al mes:** las mismas 5 preguntas en ChatGPT, Perplexity, Gemini y Copilot, y anotar si citan a Mistique y qué página:
  1. ¿Qué es Mistique Tarot?
  2. ¿Qué significa La Estrella en el tarot?
  3. ¿El Colgado es sí o no?
  4. Una app para sacar la carta del día del tarot
  5. Cómo se hace una tirada de tres cartas
- **Expectativas:** como en Google (§9), meses y no semanas. Las preguntas de marca (1) llegan antes; las genéricas (4), las últimas.
