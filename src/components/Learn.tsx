import { blogUrl, postsFor } from "@/content/blog";
import { meaningsPath } from "@/content/meanings";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { PostMini } from "./Blog";
import { Chapter } from "./Ornaments";

/**
 * Capítulo VI de la portada: las guías del blog en miniatura, de la más reciente a la más antigua, y los enlaces
 * al blog y a las 78 cartas. Sirve para vender (la profundidad de Mistique) y para el SEO: la portada es la página
 * con más autoridad y desde aquí reparte enlaces al blog. Sin artículos en el idioma, la sección no se pinta.
 */
export function Learn({ lang, t }: { lang: Locale; t: Dictionary }) {
  const l = t.learn;
  const guides = postsFor(lang).slice(0, 8);
  if (guides.length === 0) return null;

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

        <ul className="post-minis">
          {guides.map((p) => (
            <PostMini key={p.slug} post={p} t={t.blog} />
          ))}
        </ul>

        <p className="learn-more">
          <a className="btn btn--ghost" href={blogUrl(lang)}>
            {l.allGuides}
          </a>
          <a className="btn btn--ghost" href={meaningsPath(lang)}>
            {l.all}
          </a>
        </p>
      </div>
    </section>
  );
}
