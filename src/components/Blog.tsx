import { appUrl } from "@/config/site";
import { blogUrl, postsFor, postUrl, readingMinutes, type Post, type PostBlock } from "@/content/blog";
import { CARDS, cardById, cardImage, cardUrl, reversedYesNo, roman, yesNoCount, type YesNo } from "@/content/cards";
import { fill, type Dictionary } from "@/i18n";
import { htmlLang, type Locale } from "@/i18n/config";
import { Rich } from "./Rich";

type T = Dictionary["blog"];

export const formatDate = (iso: string, lang: Locale) =>
  new Intl.DateTimeFormat(htmlLang[lang], { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`));

/** `{si}`, `{no}` y `{quizas}`: cuántas cartas se inclinan por cada respuesta (datos de la app). */
export const fillStats = (s: string) =>
  s.replace(/\{si\}/g, String(yesNoCount["sí"])).replace(/\{no\}/g, String(yesNoCount.no)).replace(/\{quizas\}/g, String(yesNoCount["quizás"]));

function Text({ text, lang }: { text: string; lang: Locale }) {
  return <Rich text={fillStats(text)} lang={lang} from={{ lang, page: "blog" }} />;
}

function Answer({ y, t }: { y: YesNo; t: T }) {
  const label = y === "sí" ? t.yes : y === "no" ? t.no : t.maybe;
  const cls = y === "sí" ? "yes" : y === "no" ? "no" : "maybe";
  return <span className={`answer answer--${cls}`}>{label}</span>;
}

function YesNoTable({ group, lang, t }: { group: "majors" | string; lang: Locale; t: T }) {
  const rows = CARDS.filter((c) => (group === "majors" ? c.major : c.suit === group));
  return (
    <div className="legal__table post__yesno">
      <table>
        <thead>
          <tr>
            <th scope="col">{t.card}</th>
            <th scope="col">{t.upright}</th>
            <th scope="col">{t.reversed}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.id}>
              <td data-label={t.card}>
                <a href={cardUrl(c.id, lang)}>{c.major ? `${roman(c.n)} · ` : ""}{c.text[lang].name}</a>
              </td>
              <td data-label={t.upright}><Answer y={c.yesNo} t={t} /></td>
              <td data-label={t.reversed}><Answer y={reversedYesNo(c.yesNo)} t={t} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CardList({ items, lang, t }: { items: [string, string][]; lang: Locale; t: T }) {
  return (
    <ul className="post__cards">
      {items.map(([id, text]) => {
        const c = cardById(id);
        const name = c.text[lang].name;
        const img = cardImage(id);
        return (
          <li key={id} className={img ? "post__card" : "post__card post__card--text"}>
            {img && <img src={img} alt={fill(t.coverAlt, { card: name })} width={300} height={530} loading="lazy" decoding="async" />}
            <div>
              <h3 className="post__card-name">
                {c.major && <span className="post__card-n">{roman(c.n)}</span>}
                <a href={cardUrl(id, lang)}>{name}</a>
              </h3>
              <p className="post__keys">
                <span>{t.upright}:</span> {c.text[lang].up.join(", ")}
                <br />
                <span>{t.reversed}:</span> {c.text[lang].rev.join(", ")}
              </p>
              <p>{text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Block({ block, post, lang, t }: { block: PostBlock; post: Post; lang: Locale; t: T }) {
  if (typeof block === "string") return <p><Text text={block} lang={lang} /></p>;
  if ("h3" in block) return <h3 className="post__h3">{block.h3}</h3>;
  if ("list" in block)
    return (
      <ul className="legal__list">
        {block.list.map((item, i) => <li key={i}><Text text={item} lang={lang} /></li>)}
      </ul>
    );
  if ("steps" in block)
    return (
      <ol className="post__steps">
        {block.steps.map((item, i) => <li key={i}><Text text={item} lang={lang} /></li>)}
      </ol>
    );
  if ("note" in block)
    return (
      <ul className="legal__note">
        {block.note.map((item, i) => <li key={i}><Text text={item} lang={lang} /></li>)}
      </ul>
    );
  if ("table" in block) {
    const [head, ...rows] = block.table;
    return (
      <div className="legal__table">
        <table>
          <thead>
            <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => <td key={j} data-label={head[j]}><Text text={c} lang={lang} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if ("cta" in block) {
    return (
      <aside className="post__cta">
        <p className="post__cta-title">{block.cta.title}</p>
        <p>{block.cta.text}</p>
        <a className="btn btn--gold btn--aura" href={appUrl("blog", { lang, page: "blog", term: post.slug })} data-cta="blog">{block.cta.button}</a>
      </aside>
    );
  }
  if ("cards" in block) return <CardList items={block.cards} lang={lang} t={t} />;
  return <YesNoTable group={block.yesNo} lang={lang} t={t} />;
}

/** `heading`: nivel del título según dónde va la tarjeta (en el índice del blog, `h2`; dentro de una sección, menos). */
export function PostCard({ post, t, heading: H = "h2" }: { post: Post; t: T; heading?: "h2" | "h3" | "h4" }) {
  const img = cardImage(post.cover);
  return (
    <li className="post-card">
      {img && <img src={img} alt="" width={300} height={530} loading="lazy" decoding="async" />}
      <div className="post-card__body">
        <p className="post-card__meta">{fill(t.readTime, { n: readingMinutes(post) })}</p>
        <H className="post-card__title">
          <a href={postUrl(post.lang, post.slug)}>{post.title}</a>
        </H>
        <p>{post.excerpt}</p>
        <span className="post-card__more" aria-hidden="true">{t.read} →</span>
      </div>
    </li>
  );
}

/**
 * Titular corto de un artículo para las miniaturas: lo que va antes de los dos puntos («Tarot sí o no»), y el resto
 * como subtítulo («Qué responde cada una de las 78 cartas»).
 */
export function splitTitle(title: string): [string, string] {
  const i = title.search(/\s*:\s/);
  if (i < 0) return [title, ""];
  const rest = title.slice(i).replace(/^\s*:\s*/, "");
  return [title.slice(0, i), rest.charAt(0).toLocaleUpperCase() + rest.slice(1)];
}

/** Entrada del blog en miniatura (portada): la carta del artículo, el tiempo de lectura y el titular corto. */
export function PostMini({ post, t }: { post: Post; t: T }) {
  const img = cardImage(post.cover);
  const [title, sub] = splitTitle(post.title);
  return (
    <li className="post-mini">
      <div className="post-mini__art" aria-hidden="true">
        {img && <img src={img} alt="" width={300} height={530} loading="lazy" decoding="async" />}
      </div>
      <div className="post-mini__body">
        <p className="post-mini__meta">{fill(t.readTime, { n: readingMinutes(post) })}</p>
        <h3 className="post-mini__title">
          <a href={postUrl(post.lang, post.slug)}>{title}</a>
        </h3>
        {sub && <p className="post-mini__sub">{sub}</p>}
      </div>
    </li>
  );
}

export function Crumbs({ lang, home, items }: { lang: Locale; home: string; items: { href?: string; label: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <a href={`/${lang}/`}>{home}</a>
      {items.map((it) => (
        <span key={it.label} style={{ display: "contents" }}>
          <span aria-hidden="true">/</span>
          {it.href ? <a href={it.href}>{it.label}</a> : <span aria-current="page">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function BlogIndex({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <div className="blog">
      <header className="page-hero">
        <Crumbs lang={lang} home={t.pages.home} items={[{ label: t.blog.title }]} />
        <h1 className="display display--sm page-hero__title">{t.blog.title}</h1>
        <p className="lead">{t.blog.intro}</p>
      </header>
      <ul className="post-grid">
        {postsFor(lang).map((p) => <PostCard key={p.slug} post={p} t={t.blog} />)}
      </ul>
    </div>
  );
}

export function BlogPost({ post, t }: { post: Post; t: Dictionary }) {
  const lang = post.lang;
  const cover = cardImage(post.cover);
  const coverName = cardById(post.cover).text[lang].name;
  const related = post.related.map((s) => postsFor(lang).find((p) => p.slug === s)).filter((p): p is Post => !!p);
  return (
    <article className="legal post">
      <header className="page-hero post__hero">
        <div className="post__hero-text">
          <Crumbs lang={lang} home={t.pages.home} items={[{ href: blogUrl(lang), label: t.blog.title }, { label: post.title }]} />
          <h1 className="display display--sm page-hero__title">{post.title}</h1>
          <p className="page-hero__meta">
            {fill(t.blog.updated, { date: formatDate(post.updated, lang) })} · {fill(t.blog.readTime, { n: readingMinutes(post) })}
          </p>
        </div>
        {cover && (
          <img className="post__cover" src={cover} alt={fill(t.blog.coverAlt, { card: coverName })} width={300} height={530} fetchPriority="high" />
        )}
      </header>

      <div className="legal__layout">
        <aside className="legal__toc">
          <p className="legal__toc-title">{t.blog.toc}</p>
          <ol>
            {post.sections.map((s, i) => (
              <li key={s.h}>
                <a href={`#s${i + 1}`}>{s.h}</a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="legal__body">
          <div className="legal__intro">
            {post.intro.map((b, i) => <Block key={i} block={b} post={post} lang={lang} t={t.blog} />)}
          </div>
          {post.sections.map((s, i) => (
            <section key={s.h} id={`s${i + 1}`} className="legal__section">
              <h2 className="legal__h">{s.h}</h2>
              {s.blocks.map((b, j) => <Block key={j} block={b} post={post} lang={lang} t={t.blog} />)}
            </section>
          ))}

          {related.length > 0 && (
            <nav className="post__related" aria-label={t.blog.related}>
              <p className="eyebrow">{t.blog.related}</p>
              <ul className="post-grid post-grid--compact">
                {related.map((p) => <PostCard key={p.slug} post={p} t={t.blog} heading="h3" />)}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </article>
  );
}
