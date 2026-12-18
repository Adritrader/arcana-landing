import { blogUrl, postsFor } from "@/content/blog";
import { meaningPath, meaningsOf, meaningsPath, SUIT_ORDER } from "@/content/meanings";
import { fill, type Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { PostCard } from "./Blog";
import { Chapter } from "./Ornaments";

/** Anclas de cada grupo en el índice de significados (las mismas que `MeaningsHub`). */
const anchor = (key: string) => (key === "majors" ? "mayores" : key);

/**
 * Capítulo VI de la portada: lo que se puede aprender en la web. Los cinco grupos de cartas (con enlace a su
 * sitio en el índice), los 22 arcanos mayores enlazados uno a uno y las últimas guías del blog (solo en los
 * idiomas que tienen). Sirve para vender (la profundidad de Mistique) y para el SEO: la portada es la página
 * con más autoridad y desde aquí reparte enlaces a los significados y al blog.
 */
export function Learn({ lang, t }: { lang: Locale; t: Dictionary }) {
  const l = t.learn;
  const data = meaningsOf(lang);
  const hub = meaningsPath(lang);
  const groups = [
    { key: "majors" as const, name: t.meanings.majors, n: data.cards.filter((c) => c.major).length },
    ...SUIT_ORDER.map((s) => ({ key: s, name: data.suits[s], n: data.cards.filter((c) => c.suit === s).length })),
  ];
  const majors = data.cards.filter((c) => c.major);
  const guides = postsFor(lang).slice(0, 4);

  return (
    <section id="aprende" className="section" data-section="learn" aria-labelledby="learn-title">
      <div className="container">
        <div className="section__head section__head--split">
          <div className="section__title">
            <Chapter n="VI">{l.eyebrow}</Chapter>
            <h2 id="learn-title" className="h2">{l.title}</h2>
          </div>
          <p className="lead">{l.lead}</p>
        </div>

        <ul className="learn-groups">
          {groups.map((g) => (
            <li key={g.key}>
              <a className="learn-group" href={`${hub}#${anchor(g.key)}`}>
                <span className="learn-group__n">{fill(t.spreads.cardMany, { n: g.n })}</span>
                <h3 className="learn-group__name">{g.name}</h3>
                <p>{l.groups[g.key]}</p>
              </a>
            </li>
          ))}
        </ul>

        <nav className="learn-majors" aria-labelledby="learn-majors-title">
          <h3 id="learn-majors-title" className="learn-sub">{l.majorsTitle}</h3>
          <ul>
            {majors.map((c) => (
              <li key={c.id}>
                <a href={meaningPath(lang, c.slug)}>
                  <span aria-hidden="true">{c.numeral}</span>
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {guides.length > 0 && (
          <div className="learn-guides">
            <h3 className="learn-sub">{l.guides}</h3>
            <ul className="post-grid post-grid--compact">
              {guides.map((p) => (
                <PostCard key={p.slug} post={p} t={t.blog} heading="h4" />
              ))}
            </ul>
          </div>
        )}

        <p className="learn-more">
          <a className="btn btn--ghost" href={hub}>
            {l.all}
          </a>
          {guides.length > 0 && (
            <a className="btn btn--ghost" href={blogUrl(lang)}>
              {l.allGuides}
            </a>
          )}
        </p>
      </div>
    </section>
  );
}
