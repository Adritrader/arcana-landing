# Estrategia de SEO y contenido — Mistique Tarot

Revisada el 17-12-2026. Cubre toda la web pública en `mistiquetarot.com`: la portada, el blog y las páginas de significados de las cartas, que hasta el 16-12-2026 estaban en la app (`app.mistiquetarot.com/xx/tarot/`, que ahora redirige).

**En una frase:** Mistique compite por búsquedas de tarot con contenido que explica lo que hace la app (la carta del día, las tiradas, los significados) y termina invitando a hacerlo en ella. Nada de herramientas gratis en la landing ni de artículos en masa.

**Lo primero que hay que hacer (tú):**
1. Enviar los sitemaps en Search Console y pedir la indexación del blog: [M9](TAREAS-MANUALES.md#m9).
2. Validar las palabras clave de esta guía con datos reales: [M25](TAREAS-MANUALES.md#m25).
3. ~~Decidir si los significados pasan al dominio principal~~ ✅ Hecho el 16-12-2026: ver §3.
4. Decidir si las guías de la app (tiradas, sí o no y signos) pasan también a la web: ver §3, «Las guías de la app».

---

## 1. Dónde estamos

### Lo que ya hay (hecho el 16-12-2026)
- **Blog en español** en `/es/blog/` con 4 guías largas (de unas 1.000 a 1.500 palabras):

  | Artículo | Búsqueda principal | Lleva a la app |
  |---|---|---|
  | [Carta del día del tarot: cómo leerla en cinco minutos](https://mistiquetarot.com/es/blog/carta-del-dia-tarot/) | carta del día tarot | Carta del día, racha y diario |
  | [Los 22 arcanos mayores del tarot](https://mistiquetarot.com/es/blog/arcanos-mayores-significado/) | arcanos mayores significado | Significados y consultas |
  | [Tirada de tres cartas: pasado, presente y futuro](https://mistiquetarot.com/es/blog/tirada-tres-cartas/) | tirada de tres cartas | Tiradas gratis (tres, mente, corazón) |
  | [Tarot sí o no: qué responde cada una de las 78 cartas](https://mistiquetarot.com/es/blog/tarot-si-o-no/) | tarot sí o no | Tirada de sí o no |

- Cada artículo enlaza a la página de significado de cada carta que nombra y a otros artículos. Termina con una invitación a la app, medida con `utm_content=blog_<slug>`.
- **Datos que salen de la app, no copiados a mano:** los nombres de las 78 cartas, sus palabras clave y su respuesta de sí/no. `npm run sync:cards` los trae del repo de la app. Así el blog no puede contradecir a la app.
- **Técnico:**
  - títulos ≤ 60 caracteres y descripciones ≤ 155 (las de la portada se recortaron para que Google no las corte);
  - canonical, hreflang, Open Graph;
  - datos estructurados: `BlogPosting`, `Blog` y `BreadcrumbList` en el blog, más `WebSite` en la portada;
  - el sitemap incluye el blog con su fecha de actualización real;
  - enlace «Blog» en el menú y el pie (solo en los idiomas que tienen artículos).
- **Los significados de las 78 cartas, en el dominio principal** (`/es/tarot/la-estrella/`, `/it/tarocchi/la-stella/`…): 395 páginas en 5 idiomas, con las mismas URL y los mismos textos que tenían en la app. Llevan `Article`, `BreadcrumbList` y hreflang, enlazan a las guías del blog y están en el sitemap de la web. Las URL antiguas de la app redirigen aquí con un 301.
- **Antes de hoy:** la portada en 5 idiomas con canonical, hreflang, `Organization`, `WebApplication` y `FAQPage`.

### Lo que falta
- **Google aún no conoce el sitio:** `site:mistiquetarot.com` no devolvía nada el 16-12-2026. Sin Search Console al día, todo lo demás tarda más.
- **No hay autoridad externa:** ni redes enlazadas (`sameAs` vacío) ni enlaces de otros sitios.
- **Solo hay blog en español.** Los otros 4 idiomas tienen portada y significados, pero no guías.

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
mistiquetarot.com/es/                    portada: marca, «carta del día», «tarot diario»
mistiquetarot.com/es/blog/               índice de guías
mistiquetarot.com/es/blog/<tema>/        una guía por búsqueda
mistiquetarot.com/es/tarot/              índice de las 78 cartas (en italiano, /it/tarocchi/)
mistiquetarot.com/es/tarot/<carta>/      significado completo de cada carta
app.mistiquetarot.com/                   la app (sus pantallas no se indexan)
app.mistiquetarot.com/es/tiradas/…       guías que genera la app: tiradas, sí o no y signos (ver abajo)
```

**Enlaces internos (reglas):**
- **Blog → significados:** cada carta nombrada enlaza a su página. Hecho, con el prefijo `card:` en los textos.
- **Blog → blog:** cada artículo enlaza al menos a otros dos, en el texto y en «Sigue leyendo».
- **Significados → blog:** cada carta enlaza a dos guías en «Aprende más». Los arcanos mayores, a «Los 22 arcanos mayores» y «Tarot sí o no»; los menores, a «Tarot sí o no» y «Tirada de tres cartas». Solo en los idiomas con blog. Hecho (W31).
- **Portada → blog:** menú y pie (hecho). Cuando haya más artículos, una franja «Aprende a leer las cartas» antes de las preguntas frecuentes.

### Los significados, en el dominio principal (W25, hecho el 16-12-2026)
- **Por qué:** las 395 páginas de significados son las que más búsquedas pueden atraer («la estrella tarot», «el colgado invertido»…). En `app.` su autoridad se quedaba en el subdominio; en `mistiquetarot.com` suman con el blog y la portada. Se movieron antes de que Google las indexara, así que el cambio no cuesta nada.
- **Cómo:** la landing las genera en su build. `npm run sync:cards` copia de la app los textos, las correspondencias y las imágenes de cada carta. Los textos se siguen escribiendo en la app: si cambian, se vuelve a lanzar el script y se sube el resultado.
- **Redirección:** la app responde con un 301 de `app.mistiquetarot.com/xx/tarot/*` a la misma ruta en `mistiquetarot.com` (en `vercel.json` del repo de la app). Su `sitemap.xml` ya no las lista (desde el 17-12-2026 solo lleva sus 120 guías), y las guías enlazan a las cartas directamente en `mistiquetarot.com`.

### Las guías de la app: decisión pendiente
Desde el 17-12-2026 la app publica en su subdominio 120 páginas indexables (24 por idioma): las 9 tiradas explicadas (`/es/tiradas/…`), el tarot sí o no (`/es/tarot-si-o-no/`) y el tarot de cada signo (`/es/tarot-y-zodiaco/…`). Chocan con esta estrategia:
- **Compiten con el blog.** `app.mistiquetarot.com/es/tarot-si-o-no/` tiene el mismo título que [el artículo del blog](https://mistiquetarot.com/es/blog/tarot-si-o-no/). Si dos páginas de la misma marca persiguen la misma búsqueda, Google suele quedarse con una y la otra no aparece. Las tiradas y los signos coinciden además con las semanas 3, 5, 6, 8 y 9 del calendario (§5).
- **Reparten la autoridad.** Es el mismo motivo por el que los significados pasaron al dominio principal (W25).

**Opciones:** pasarlas a la landing como se hizo con las cartas (recomendado), o dejarlas en la app y quitar del calendario los temas que ya cubren. Mientras no se decida, no escribir en el blog las semanas 3, 5, 6, 8 y 9.

---

## 4. Mapa de palabras clave (español)

Las búsquedas son las de intención clara en cada tema, **sin volumen inventado**. Hay que validarlas con Keyword Planner o con Search Console (M25) y reordenar el calendario con esos datos.

| Grupo | Búsquedas | Página que las cubre | Estado |
|---|---|---|---|
| Marca | mistique tarot, mistique tarot app | Portada | ✅ |
| Carta del día | carta del día tarot, tarot del día, tarot diario, carta del tarot de hoy | Portada (hacerlo) + [artículo](https://mistiquetarot.com/es/blog/carta-del-dia-tarot/) (cómo leerla) | ✅ |
| Significado de cada carta | «<carta> tarot», «<carta> significado», «<carta> invertida», «<carta> amor», «<carta> sí o no» | Páginas de significados (`/es/tarot/<carta>/`) | ✅ |
| Arcanos | arcanos mayores, arcanos mayores significado, 22 arcanos | [Artículo](https://mistiquetarot.com/es/blog/arcanos-mayores-significado/) | ✅ |
| | arcanos menores, significado de los palos del tarot, figuras de la corte | Artículos 1 y 12 del calendario | Falta |
| Sí o no | tarot sí o no, cartas del tarot que dicen sí, carta invertida sí o no | [Artículo](https://mistiquetarot.com/es/blog/tarot-si-o-no/) | ✅ |
| Tiradas | tirada de tres cartas, tarot pasado presente futuro | [Artículo](https://mistiquetarot.com/es/blog/tirada-tres-cartas/) | ✅ |
| | tirada del amor, tirada cruz celta, tirada de la herradura, tirada para tomar una decisión, tirada mente cuerpo espíritu, tirada del año | Una guía por tirada (calendario) | Falta |
| Aprender | cómo leer el tarot, tarot para principiantes, cómo leer cartas invertidas, qué preguntar al tarot | Calendario | Falta |
| Luna | tirada de luna llena, tirada de luna nueva, tarot y fases de la luna | Calendario (la tirada Ciclo lunar de la app solo se abre en luna llena y nueva) | Falta |
| Astrología y tarot | arcano de mi signo, tarot y zodiaco, carta de nacimiento tarot, carta del año tarot | Calendario (la pestaña «Tu cielo» de la app hace esos cálculos) | Falta |
| Barajas e historia | tarot Rider-Waite, tarot de Marsella, diferencias entre Marsella y Rider-Waite, historia del tarot | Calendario (la app tiene barajas históricas) | Falta |

### En los otros idiomas
Son los equivalentes a validar en cada mercado, no traducciones literales. Cada idioma tiene su forma de buscar.

| | Inglés | Portugués (Brasil) | Francés | Italiano |
|---|---|---|---|---|
| Carta del día | tarot card of the day, daily tarot | carta do dia tarô, tarô do dia | carte du jour tarot, tirage du jour | carta del giorno tarocchi |
| Sí o no | yes or no tarot | tarô sim ou não | tarot oui non | tarocchi sì o no |
| Tres cartas | three card tarot spread | tiragem de três cartas | tirage en 3 cartes | stesa a tre carte |
| Arcanos mayores | major arcana meanings | arcanos maiores significado | arcanes majeurs signification | arcani maggiori significato |

---

## 5. Calendario de contenidos

**Ritmo:** un artículo nuevo a la semana en español y, desde la semana 5, la traducción al inglés de los 4 primeros (uno por semana). Cada artículo se escribe sobre lo que hace la app y se comprueba contra su código antes de publicarse.

| Sem. | Artículo (búsqueda principal) | Lleva a | Por qué en este orden |
|---|---|---|---|
| 1 | Arcanos menores: los 56 y lo que cuenta cada palo (*arcanos menores*) | Significados | Cierra el grupo de los arcanos con el que ya hay |
| 2 | Cartas invertidas: cómo leerlas sin agobiarte (*cartas invertidas tarot*) | Consultas | Duda muy común; la app las usa (algo más de 1 de cada 4) |
| 3 | Tirada del amor paso a paso (*tirada del amor*) | Tirada del corazón (gratis) | Tema con mucha demanda y tirada gratis en la app |
| 4 | Cómo hacer preguntas al tarot (*qué preguntar al tarot*) | Consultas | Mejora todas las lecturas; enlaza con todo |
| 5 | La Cruz Celta explicada (*tirada cruz celta*) | Mistique+ | La tirada más buscada; lleva al plan de pago |
| 6 | Tirada de luna llena y luna nueva (*tirada luna llena*) | Ciclo lunar (Mistique+) | Contenido de temporada: publicar unos días antes de una luna llena |
| 7 | Tarot para principiantes: por dónde empezar (*tarot para principiantes*) | Carta del día | Puerta de entrada al blog |
| 8 | Tu arcano según tu signo (*tarot y zodiaco*) | «Tu cielo» | Cruza dos públicos: tarot y astrología |
| 9 | Tirada de la herradura (*tirada de la herradura*) | Mistique+ | Otra tirada clásica de pago |
| 10 | Marsella o Rider-Waite: diferencias (*tarot de marsella*) | Barajas | Diferencia a Mistique: barajas históricas |
| 11 | Tus cartas de nacimiento y tu carta del año (*carta de nacimiento tarot*) | «Tu cielo» (Mistique+) | Muy compartible; buen tema para enero |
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
- [ ] **Introducción:** responde a la pregunta en las dos primeras frases y luego promete lo que viene.
- [ ] **Secciones (H2):** las dudas que la gente tiene sobre el tema (las de «Más preguntas» de Google).
- [ ] **Enlaces:** cada carta nombrada con `card:<id>`; al menos 2 artículos con `blog:<slug>`; un bloque `cta` al final.
- [ ] **Algo propio:** un ejemplo resuelto, una tabla o una plantilla que no tengan los demás.
- [ ] **Tono:** el de la app, cercano y sin dramatismo; nada de promesas.

**Al publicar:**
- [ ] El archivo va en `src/content/blog/<idioma>/<slug>.ts` y se suma a la lista de `src/content/blog/index.ts`.
- [ ] `npm run build` sin errores. Revisa la página en el móvil.
- [ ] En Search Console, *Inspección de URLs* → *Solicitar indexación*.
- [ ] Si cambias algo importante más adelante, actualiza `updated`: es la fecha que lee el sitemap.

**Traducciones:** el artículo traducido es un archivo nuevo en su idioma, con su propio slug. En los dos archivos, `translations` apunta al otro. El hreflang y el selector de idioma se ajustan solos. El enlace «Blog» del menú aparece en un idioma en cuanto tiene un artículo.

---

## 7. Técnico: pendiente

| Qué | Por qué | Quién |
|---|---|---|
| W30: imagen para compartir de cada artículo | Hoy todos comparten la de la portada; una con la carta y el título se comparte más | Yo |
| W23/W24: rendimiento real (Core Web Vitals) | Es factor de posicionamiento; el blog es estático y ligero, pero hay que medirlo | Yo, cuando haya tráfico |
| Revisar *Indexación de páginas* en Search Console | Detectar páginas excluidas o duplicadas | Tú (a las 2–4 semanas de M9) |

Ya está bien y no hay que tocarlo: export estático (rápido), URL limpias con barra final, `robots.txt` y sitemaps en los dos dominios, canonical y hreflang en todo el sitio, y una sola H1 por página.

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

**GA4 (desde M8):**
- Visitas que entran por `/es/blog/*`.
- `landing_cta_click` con `cta = blog_<slug>`: qué artículo manda más gente a la app.
- En la app: altas que llegan con `utm_content=blog_*`.

**Revisión mensual (30 minutos):**
1. En Search Console, las búsquedas con impresiones pero sin clics. ¿Hay que ampliar o retitular algún artículo?
2. Búsquedas para las que no hay página: posible artículo nuevo.
3. Actualiza `updated` en lo que cambies.

**Expectativas:** en un dominio nuevo, lo normal es que el tráfico de búsqueda tarde meses, no semanas. Al principio, la señal buena es que las impresiones crezcan, aunque los clics sean pocos. Por eso conviene empezar ya y mantener el ritmo.
