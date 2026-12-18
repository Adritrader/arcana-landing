import { decks, spreads } from "@/config/content";
import { getPrices, TRIAL_DAYS } from "@/config/pricing";
import { site } from "@/config/site";
import { blogUrl, hasBlog, posts, postsFor, postUrl, type Post, type PostBlock } from "@/content/blog";
import { CARDS, cardById, cardUrl, reversedYesNo, roman, type YesNo } from "@/content/cards";
import { meaningPath, meaningsOf, meaningsPath } from "@/content/meanings";
import { fillStats, formatDate } from "@/components/Blog";
import { answerLabel, meaningSub, meaningSummary } from "@/components/Meanings";
import { fillTokens, resolveHref } from "@/components/Rich";
import { dictionaries, fill } from "@/i18n";
import { localeNames, locales, type Locale } from "@/i18n/config";
import { pageUrl } from "@/i18n/pages";

/**
 * `llms.txt` (https://llmstxt.org): resumen de la web en Markdown para asistentes y agentes de IA, con enlaces
 * a lo importante. Y `/<idioma>/llms-full.txt`: los 78 significados (y el blog, donde lo hay) en texto plano.
 *
 * Todo sale de los diccionarios, de los datos de la app y de los artículos: nada se escribe aquí a mano, así que
 * no puede prometer más que la web. Los dos llevan `X-Robots-Tag: noindex` (`vercel.json`) para que los buscadores
 * citen las páginas y no estos archivos.
 */

/** Nombre de cada idioma en inglés, para el texto de `llms.txt`. */
const englishNames: Record<Locale, string> = { es: "Spanish", en: "English", pt: "Portuguese (Brazil)", fr: "French", it: "Italian" };
const andList = (items: string[]) => new Intl.ListFormat("en", { type: "conjunction" }).format(items);

const abs = (path: string) => (path.startsWith("/") ? `${site.url}${path}` : path);

/** Texto del blog a Markdown: enlaces `card:`, `blog:`, `@terms`… a URL completas; `**negrita**` se queda igual. */
const md = (text: string, lang: Locale) =>
  fillStats(fillTokens(text)).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label: string, href: string) => `[${label}](${abs(resolveHref(href, lang))})`);

const cell = (s: string) => s.replace(/\|/g, "\\|");
const table = (rows: string[][]) => {
  const [head, ...body] = rows;
  return [head, head.map(() => "---"), ...body].map((r) => `| ${r.map(cell).join(" | ")} |`).join("\n");
};

// --- llms.txt ---

export function llmsIndex(): string {
  const en = dictionaries.en;
  const price = getPrices("en");
  const spreadList = spreads.map((s) => {
    const notes = [
      s.cards === 1 ? en.spreads.cardOne : fill(en.spreads.cardMany, { n: s.cards }),
      ...(s.tier === "plus" ? ["Mistique+"] : []),
      ...("lunarOnly" in s && s.lunarOnly ? ["only at full and new moon"] : []),
    ];
    return `${en.spreads.names[s.id]} (${notes.join(", ")})`;
  });
  const deckList = (tier: "free" | "plus") =>
    andList(decks.filter((d) => d.tier === tier).map((d) => `${en.decks.items[d.id].name} (${en.decks.items[d.id].detail})`));
  const apps = en.faq.items.find((i) => i.id === "apps")!;

  const lines = [
    `# ${site.name}`,
    "",
    `> ${en.meta.description}`,
    "",
    `${site.name} is a daily tarot web app (${site.webAppUrl}/). This site has its product pages, the meaning of all 78 tarot cards and tarot guides, in ${andList(locales.map((l) => englishNames[l]))} (Spanish is the default). Run by ${site.company}. Contact: ${site.contactEmail}.`,
    "",
    `- ${en.hero.subtitle}`,
    `- Free plan: ${en.plus.freePerks.join("; ")}. ${en.plus.freeNote}`,
    `- Mistique+: ${price.monthly} ${en.plus.perMonth} or ${price.annual} ${en.plus.perYear}. ${en.plus.plusIntro} ${en.plus.plusPerks.join("; ")}. ${fill(en.plus.micro, { days: TRIAL_DAYS, price: price.annual })}`,
    `- Spreads: ${spreadList.join(", ")}.`,
    `- Decks: ${deckList("free")} are free; ${deckList("plus")} come with Mistique+. ${en.decks.historicLead}`,
    `- ${apps.q} ${apps.a}`,
    `- ${en.footer.disclaimer}`,
    "",
    "## Card meanings",
    "",
    "All 78 cards (22 Major Arcana and 56 Minor Arcana), one page per card: upright and reversed meaning, love, work, yes or no answer, correspondences, symbolism and history.",
    "",
    ...locales.map((l) => `- [${dictionaries[l].meanings.hubTitle}](${abs(meaningsPath(l))}): ${localeNames[l]}. ${dictionaries[l].meanings.hubIntro}`),
    `- Example: [${meaningsOf("en").cards.find((c) => c.id === "m17")!.name}](${abs(meaningPath("en", meaningsOf("en").cards.find((c) => c.id === "m17")!.slug))})`,
    "",
    "## Guides",
    "",
    ...posts.map((p) => `- [${p.title}](${abs(postUrl(p.lang, p.slug))}): ${localeNames[p.lang]}. ${p.excerpt}`),
    "",
    "## Product",
    "",
    ...locales.map((l) => `- [${dictionaries[l].meta.title}](${abs(`/${l}/`)}): ${localeNames[l]}`),
    `- [${en.nav.open}](${site.webAppUrl}/)`,
    "",
    "## Optional",
    "",
    ...locales.map(
      (l) => `- [${localeNames[l]}, full text](${abs(`/${l}/llms-full.txt`)}): all 78 card meanings${hasBlog(l) ? ` and the ${postsFor(l).length} blog guides` : ""}`,
    ),
    `- [Contact](${abs(pageUrl("contact", "en"))}), [Terms](${abs(pageUrl("terms", "en"))}), [Privacy](${abs(pageUrl("privacy", "en"))})`,
    "",
  ];
  return lines.join("\n");
}

// --- /<idioma>/llms-full.txt ---

function meaningsMarkdown(lang: Locale): string[] {
  const t = dictionaries[lang];
  const data = meaningsOf(lang);
  const L = data.labels;
  const out = [
    `# ${site.name} — ${t.meanings.hubTitle}`,
    "",
    `> ${t.meanings.hubIntro}`,
    "",
    `${abs(meaningsPath(lang))} · ${fill(t.blog.updated, { date: formatDate(data.updated, lang) })}`,
    "",
    t.footer.disclaimer,
    "",
  ];
  for (const c of data.cards) {
    const rev = reversedYesNo(c.yesNo);
    out.push(
      `## ${c.name}`,
      "",
      `${abs(meaningPath(lang, c.slug))} · ${meaningSub(c, lang, t)}`,
      "",
      meaningSummary(c, lang, t),
      "",
      `### ${t.meanings.upright}`,
      "",
      `**${t.meanings.keywords}:** ${c.up.join(", ")}`,
      "",
      c.meaningUp,
      "",
      `### ${t.meanings.reversed}`,
      "",
      `**${t.meanings.keywords}:** ${c.rev.join(", ")}`,
      "",
      c.meaningRev,
      "",
      `### ${L.love}`,
      "",
      c.love,
      "",
      `### ${L.work}`,
      "",
      c.work,
      "",
      `### ${L.yesNo}`,
      "",
      `${answerLabel(c.yesNo, L)}. ${t.meanings.reversedAnswer}: ${answerLabel(rev, L)}.`,
      "",
      `> ${c.advice}`,
      "",
      `### ${L.correspondences}`,
      "",
      ...c.facts.map(([k, v]) => `- ${k}: ${v}`),
      "",
      `### ${L.symbols}`,
      "",
      `_${L.symbolsNote}._ ${c.symbols}`,
      "",
      `### ${L.history}`,
      "",
      c.history,
      "",
    );
  }
  return out;
}

function blockMarkdown(b: PostBlock, lang: Locale): string | null {
  const t = dictionaries[lang].blog;
  const answer = (y: YesNo) => (y === "sí" ? t.yes : y === "no" ? t.no : t.maybe);
  if (typeof b === "string") return md(b, lang);
  if ("h3" in b) return `#### ${b.h3}`;
  if ("list" in b) return b.list.map((i) => `- ${md(i, lang)}`).join("\n");
  if ("steps" in b) return b.steps.map((i, n) => `${n + 1}. ${md(i, lang)}`).join("\n");
  if ("note" in b) return b.note.map((i) => `> ${md(i, lang)}`).join("\n>\n");
  if ("table" in b) return table(b.table.map((r) => r.map((c) => md(c, lang))));
  // La llamada a la app es publicidad, no contenido: fuera.
  if ("cta" in b) return null;
  if ("cards" in b)
    return b.cards
      .map(([id, text]) => {
        const c = cardById(id);
        const x = c.text[lang];
        return `- **[${c.major ? `${roman(c.n)} · ` : ""}${x.name}](${abs(cardUrl(id, lang))})**. ${t.upright}: ${x.up.join(", ")}. ${t.reversed}: ${x.rev.join(", ")}. ${md(text, lang)}`;
      })
      .join("\n");
  const group = CARDS.filter((c) => (b.yesNo === "majors" ? c.major : c.suit === b.yesNo));
  return table([
    [t.card, t.upright, t.reversed],
    ...group.map((c) => [`${c.major ? `${roman(c.n)} · ` : ""}${c.text[lang].name}`, answer(c.yesNo), answer(reversedYesNo(c.yesNo))]),
  ]);
}

function postMarkdown(p: Post): string[] {
  const t = dictionaries[p.lang];
  const blocks = (bs: PostBlock[]) => bs.map((b) => blockMarkdown(b, p.lang)).filter((s): s is string => s !== null).flatMap((s) => [s, ""]);
  return [
    `## ${p.title}`,
    "",
    `${abs(postUrl(p.lang, p.slug))} · ${fill(t.blog.updated, { date: formatDate(p.updated, p.lang) })}`,
    "",
    ...blocks(p.intro),
    ...p.sections.flatMap((s) => [`### ${s.h}`, "", ...blocks(s.blocks)]),
  ];
}

export function llmsFull(lang: Locale): string {
  const t = dictionaries[lang];
  const out = meaningsMarkdown(lang);
  if (hasBlog(lang)) {
    out.push(`# ${site.name} — ${t.blog.title}`, "", `> ${t.blog.intro}`, "", abs(blogUrl(lang)), "");
    for (const p of postsFor(lang)) out.push(...postMarkdown(p));
  }
  return out.join("\n");
}
