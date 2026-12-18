import { appUrl } from "@/config/site";
import { postsFor, postUrl, type Post } from "@/content/blog";
import { reversedYesNo, type YesNo } from "@/content/cards";
import { meaningImage, meaningPath, meaningsOf, meaningsPath, SUIT_ORDER, type Meaning, type MeaningLabels } from "@/content/meanings";
import { fill, type Dictionary } from "@/i18n";
import { htmlLang, type Locale } from "@/i18n/config";
import { Crumbs, formatDate, PostCard } from "./Blog";

const answerClass = (y: YesNo) => (y === "sí" ? "yes" : y === "no" ? "no" : "maybe");
export const answerLabel = (y: YesNo, l: MeaningLabels) => (y === "sí" ? l.yes : y === "no" ? l.no : l.maybe);

function Answer({ y, labels }: { y: YesNo; labels: MeaningLabels }) {
  return <span className={`answer answer--${answerClass(y)}`}>{answerLabel(y, labels)}</span>;
}

/** Subtítulo de la carta, como en la app: «Arcanos mayores · XVII · Acuario» o «Copas · agua». */
export const meaningSub = (c: Meaning, lang: Locale, t: Dictionary) =>
  c.major ? [t.meanings.majors, c.numeral, c.astro].filter(Boolean).join(" · ") : `${meaningsOf(lang).suits[c.suit!]} · ${c.element}`;

/**
 * «La Estrella, en pocas palabras: …». Una frase que se entiende sola, con el nombre de la carta, sus palabras
 * clave y su respuesta de sí o no: responde de entrada a lo que se busca, y es el fragmento que suelen citar
 * Google y los asistentes con IA. Sale de los datos de la app, así que no puede contradecir al resto de la página.
 */
export function meaningSummary(c: Meaning, lang: Locale, t: Dictionary): string {
  const L = meaningsOf(lang).labels;
  const list = new Intl.ListFormat(htmlLang[lang], { type: "conjunction" });
  return fill(t.meanings.summary, {
    name: c.name,
    up: list.format(c.up),
    rev: list.format(c.rev),
    yn: answerLabel(c.yesNo, L),
    ynRev: answerLabel(reversedYesNo(c.yesNo), L),
  });
}

/** Guías del blog que amplían cada carta (solo en los idiomas con blog). */
function relatedPosts(c: Meaning, lang: Locale): Post[] {
  const wanted = c.major ? ["arcanos-mayores-significado", "tarot-si-o-no"] : ["arcanos-menores", "cartas-invertidas-tarot"];
  const posts = postsFor(lang);
  return wanted.map((s) => posts.find((p) => p.slug === s)).filter((p): p is Post => !!p);
}

function Cta({ t, cta }: { t: Dictionary; cta: string }) {
  return (
    <aside className="post__cta">
      <p className="post__cta-title">{t.meanings.ctaTitle}</p>
      <p>{t.meanings.ctaBody}</p>
      <a className="btn btn--gold btn--aura" href={appUrl(cta)} data-cta={cta}>
        {t.meanings.ctaButton}
      </a>
    </aside>
  );
}

const groupId = (key: string) => (key === "majors" ? "mayores" : key);

/** Guía del blog que explica cada grupo de cartas (solo en los idiomas que la tienen). */
const groupGuide = (key: string, lang: Locale) =>
  postsFor(lang).find((p) => p.slug === (key === "majors" ? "arcanos-mayores-significado" : "arcanos-menores"));

export function MeaningsHub({ lang, t }: { lang: Locale; t: Dictionary }) {
  const data = meaningsOf(lang);
  const groups = [
    { key: "majors" as const, name: t.meanings.majors, cards: data.cards.filter((c) => c.major) },
    ...SUIT_ORDER.map((s) => ({ key: s, name: data.suits[s], cards: data.cards.filter((c) => c.suit === s) })),
  ];
  return (
    <div className="meanings">
      <header className="page-hero">
        <Crumbs lang={lang} home={t.pages.home} items={[{ label: t.nav.meanings }]} />
        <h1 className="display display--sm page-hero__title">{t.meanings.hubTitle}</h1>
        <p className="lead">{t.meanings.hubIntro}</p>
        <nav className="meanings__jump" aria-label={t.meanings.groups}>
          {groups.map((g) => (
            <a key={g.key} href={`#${groupId(g.key)}`}>
              {g.name}
            </a>
          ))}
        </nav>
      </header>
      {groups.map((g) => (
        <section key={g.key} id={groupId(g.key)} className="meanings__group" aria-labelledby={`h-${groupId(g.key)}`}>
          <h2 id={`h-${groupId(g.key)}`} className="legal__h">
            {g.name}
          </h2>
          <p className="meanings__group-intro">
            {t.learn.groups[g.key]}
            {groupGuide(g.key, lang) && (
              <>
                {" "}
                <a href={postUrl(lang, groupGuide(g.key, lang)!.slug)}>{groupGuide(g.key, lang)!.title} →</a>
              </>
            )}
          </p>
          <ul className="meanings__grid">
            {g.cards.map((c) => (
              <li key={c.id}>
                <a href={meaningPath(lang, c.slug)}>
                  <img src={meaningImage(lang, c.id)} alt="" width={420} height={728} loading="lazy" decoding="async" />
                  <span>{c.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Cta t={t} cta="meanings" />
    </div>
  );
}

export function MeaningPage({ card: c, lang, t }: { card: Meaning; lang: Locale; t: Dictionary }) {
  const data = meaningsOf(lang);
  const L = data.labels;
  const i = data.cards.findIndex((x) => x.id === c.id);
  const prev = data.cards[(i + 77) % 78];
  const next = data.cards[(i + 1) % 78];
  const related = relatedPosts(c, lang);
  return (
    <article className="meaning">
      <div className="meaning__layout">
        <figure className="meaning__art">
          <img src={meaningImage(lang, c.id)} alt={c.name} width={420} height={728} fetchPriority="high" />
        </figure>

        <div className="meaning__main">
          <header className="meaning__head">
            <Crumbs lang={lang} home={t.pages.home} items={[{ href: meaningsPath(lang), label: t.nav.meanings }, { label: c.name }]} />
            <h1 className="display display--sm page-hero__title">{c.name}</h1>
            <p className="meaning__sub">{meaningSub(c, lang, t)}</p>
            <p className="lead">{meaningSummary(c, lang, t)}</p>
            <p className="page-hero__meta">
              <time dateTime={data.updated}>{fill(t.blog.updated, { date: formatDate(data.updated, lang) })}</time>
            </p>
          </header>

          <section className="meaning__sec">
            <h2 className="meaning__h">{t.meanings.upright}</h2>
            <ul className="chips" aria-label={t.meanings.keywords}>
              {c.up.map((k) => <li key={k}>{k}</li>)}
            </ul>
            <p>{c.meaningUp}</p>
          </section>

          <section className="meaning__sec">
            <h2 className="meaning__h">{t.meanings.reversed}</h2>
            <ul className="chips chips--rev" aria-label={t.meanings.keywords}>
              {c.rev.map((k) => <li key={k}>{k}</li>)}
            </ul>
            <p>{c.meaningRev}</p>
          </section>

          <div className="meaning__panels">
            <section className="meaning__panel">
              <h3>{L.love}</h3>
              <p>{c.love}</p>
            </section>
            <section className="meaning__panel">
              <h3>{L.work}</h3>
              <p>{c.work}</p>
            </section>
            <section className="meaning__panel meaning__panel--yn">
              <h3>{L.yesNo}</h3>
              <p className="meaning__yn">
                <Answer y={c.yesNo} labels={L} />
              </p>
              <p className="meaning__yn-rev">
                {t.meanings.reversedAnswer}: <Answer y={reversedYesNo(c.yesNo)} labels={L} />
              </p>
            </section>
          </div>

          <blockquote className="meaning__advice">{c.advice}</blockquote>

          <section className="meaning__sec">
            <h2 className="meaning__h">{L.correspondences}</h2>
            <dl className="meaning__facts">
              {c.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="meaning__sec">
            <h2 className="meaning__h">{L.symbols}</h2>
            <p className="meaning__note">{L.symbolsNote}</p>
            <p>{c.symbols}</p>
          </section>

          <section className="meaning__sec">
            <h2 className="meaning__h">{L.history}</h2>
            <p>{c.history}</p>
          </section>

          {related.length > 0 && (
            <nav className="post__related" aria-label={t.meanings.learn}>
              <p className="eyebrow">{t.meanings.learn}</p>
              <ul className="post-grid post-grid--compact">
                {related.map((p) => <PostCard key={p.slug} post={p} t={t.blog} heading="h3" />)}
              </ul>
            </nav>
          )}

          <Cta t={t} cta={`meaning_${c.id}`} />

          <nav className="meaning__pager" aria-label={`${t.meanings.prev} / ${t.meanings.next}`}>
            <a href={meaningPath(lang, prev.slug)} rel="prev">
              <span>← {t.meanings.prev}</span>
              {prev.name}
            </a>
            <a href={meaningPath(lang, next.slug)} rel="next">
              <span>{t.meanings.next} →</span>
              {next.name}
            </a>
          </nav>
        </div>
      </div>
    </article>
  );
}
