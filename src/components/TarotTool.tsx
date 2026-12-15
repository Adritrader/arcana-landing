"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { appUrl, cardUrl } from "@/config/site";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { track } from "@/lib/analytics";
import { cardImage, fill, REVERSED_CHANCE, toolSpread, type TarotCard, type TarotData, type ToolKey } from "@/tarot";
import { effectiveYesNo, type YesNo } from "@/tarot/shared/consult";
import { analyze } from "@/tarot/shared/reading";
import { synthesisLines } from "@/tarot/synthesis";
import { CardBack } from "./CardArt";
import { Icon } from "./Icon";
import "@/styles/tarot.css";

/**
 * Tirada gratis en el navegador, sin cuenta: se baraja, se eligen las cartas boca abajo y se les da la vuelta.
 * Todo el texto sale de la app (`data`): significados escritos a mano y frases de sus reglas clásicas.
 * La pregunta no sale del componente: ni se guarda ni se envía (tampoco a la analítica).
 */
type Text = Dictionary["tools"];
type Pick = { idx: number; reversed: boolean };
type Phase = "intro" | "shuffling" | "pick" | "spread";
type State = { phase: Phase; deck: Pick[]; picked: number[]; revealed: boolean[]; kept: boolean };

/** Cartas boca abajo entre las que se elige. */
const FAN = 12;
/** La carta del día se guarda en este navegador hasta medianoche. */
const DAILY_KEY = "mistique_daily";

const initial: State = { phase: "intro", deck: [], picked: [], revealed: [], kept: false };

/** Entero uniforme en [0, n) con `crypto.getRandomValues` (sin sesgo de módulo). */
function randInt(n: number) {
  const buf = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / n) * n;
  do crypto.getRandomValues(buf);
  while (buf[0] >= limit);
  return buf[0] % n;
}

/** Baraja las 78 cartas (Fisher-Yates) y decide cuáles salen invertidas, con la probabilidad de la app. */
function shuffleDeck(): Pick[] {
  const order = Array.from({ length: 78 }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = randInt(i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order.map((idx) => ({ idx, reversed: randInt(1000) < REVERSED_CHANCE * 1000 }));
}

const localDay = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function TarotTool({ tool, lang, data, t, plusHref }: { tool: ToolKey; lang: Locale; data: TarotData; t: Text; plusHref: string }) {
  const { cards: total, spread } = toolSpread[tool];
  const positions = spread ? data.ui.spreads[spread].positions : [];
  const [s, setS] = useState<State>(initial);
  const [question, setQuestion] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const spreadRef = useRef<HTMLDivElement>(null);
  const reported = useRef(false);
  const timers = useRef<number[]>([]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, reducedMotion() ? 0 : ms));
  };
  useEffect(() => () => timers.current.forEach((id) => clearTimeout(id)), []);

  // La carta del día ya sacada hoy en este navegador se vuelve a mostrar.
  useEffect(() => {
    if (tool !== "daily") return;
    try {
      const saved = JSON.parse(localStorage.getItem(DAILY_KEY) || "null");
      if (saved?.d === localDay() && Number.isInteger(saved.i) && saved.i >= 0 && saved.i < 78) {
        reported.current = true;
        setS({ phase: "spread", deck: [{ idx: saved.i, reversed: !!saved.r }], picked: [0], revealed: [true], kept: true });
      }
    } catch {
      /* almacenamiento bloqueado: se saca una carta nueva */
    }
  }, [tool]);

  const drawn = s.picked.map((i) => ({ card: data.cards[s.deck[i].idx], reversed: s.deck[i].reversed }));
  const allRevealed = s.phase === "spread" && s.revealed.length === total && s.revealed.every(Boolean);

  useEffect(() => {
    if (!allRevealed || reported.current) return;
    reported.current = true;
    track("tool_reading", { tool, lang, has_question: question.trim().length > 0 });
  }, [allRevealed, tool, lang, question]);

  const start = () => {
    reported.current = false;
    setS({ ...initial, phase: "shuffling", deck: shuffleDeck() });
    track("tool_shuffle", { tool, lang });
    later(() => setS((p) => (p.phase === "shuffling" ? { ...p, phase: "pick" } : p)), 900);
  };

  const flip = (i: number) => setS((p) => ({ ...p, revealed: p.revealed.map((v, k) => (k === i ? true : v)) }));

  const pick = (i: number) => {
    if (s.phase !== "pick" || s.picked.includes(i) || s.picked.length >= total) return;
    const picked = [...s.picked, i];
    setS({ ...s, picked });
    if (picked.length < total) return;
    if (tool === "daily") {
      try {
        localStorage.setItem(DAILY_KEY, JSON.stringify({ d: localDay(), i: s.deck[i].idx, r: s.deck[i].reversed }));
      } catch {
        /* sin almacenamiento: la carta vale solo para esta visita */
      }
    }
    later(() => {
      setS((p) => ({ ...p, phase: "spread", revealed: Array(total).fill(false) }));
      requestAnimationFrame(() => spreadRef.current?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" }));
      if (total === 1) later(() => flip(0), 500);
    }, 450);
  };

  const again = () => {
    setS(initial);
    setQuestion("");
    root.current?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
  };

  const prompt = spread ? data.ui.spreads[spread].prompt : "";
  const status = total === 1 ? t.pickOne : fill(t.pickMany, { n: total });

  return (
    <div className={`tarot tarot--${tool}`} ref={root}>
      {s.phase !== "spread" && (
        <div className="tarot__table">
          {s.phase === "intro" ? (
            <>
              {tool !== "daily" && (
                <div className="tarot__ask">
                  <label htmlFor={`q-${tool}`} className="tarot__label">
                    {t.question}
                  </label>
                  <p className="tarot__prompt">{prompt}</p>
                  <input
                    id={`q-${tool}`}
                    className="tarot__input"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && start()}
                    placeholder={t.questionPh}
                    maxLength={160}
                    autoComplete="off"
                  />
                  <p className="tarot__note">
                    <Icon name="lock" size={14} /> {t.questionNote}
                  </p>
                </div>
              )}
              <div className="tarot__stack" aria-hidden="true">
                {[0, 1, 2].map((k) => (
                  <span key={k}>
                    <CardBack id={`stack-${tool}-${k}`} />
                  </span>
                ))}
              </div>
              <button type="button" className="btn btn--gold btn--lg btn--aura" onClick={start}>
                {t.shuffle} <Icon name="sparkle" size={18} />
              </button>
            </>
          ) : (
            <>
              <p className="tarot__status" aria-live="polite">
                {status} <span>· {fill(t.picked, { n: s.picked.length, total })}</span>
              </p>
              <div className={`tarot__fan${s.phase === "shuffling" ? " is-shuffling" : ""}`}>
                {Array.from({ length: FAN }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`tarot__fan-card${s.picked.includes(i) ? " is-picked" : ""}`}
                    style={{ "--i": i, "--o": i - (FAN - 1) / 2 } as React.CSSProperties}
                    onClick={() => pick(i)}
                    disabled={s.phase !== "pick" || s.picked.includes(i) || s.picked.length >= total}
                    aria-label={`${status}: ${i + 1} / ${FAN}`}
                  >
                    <CardBack id={`fan-${tool}-${i}`} />
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {s.phase === "spread" && (
        <div className="tarot__spread" ref={spreadRef}>
          {question.trim() && <p className="tarot__question">{question.trim()}</p>}
          <div className={`tarot__slots tarot__slots--${total}`}>
            {drawn.map((d, i) => (
              <div className="tarot__slot" key={i}>
                {positions[i] && <p className="tarot__pos">{positions[i][0]}</p>}
                <button
                  type="button"
                  className={`flip tarot__flip${s.revealed[i] ? " is-revealed" : ""}`}
                  onClick={() => flip(i)}
                  disabled={s.revealed[i]}
                  aria-label={s.revealed[i] ? d.card.name : positions[i]?.[0] || t.pickOne}
                >
                  <span className="flip__inner">
                    <span className="flip__face flip__back">
                      <CardBack id={`slot-${tool}-${i}`} />
                    </span>
                    <span className="flip__face flip__front">
                      <img src={cardImage(d.card.id)} alt="" width={300} height={517} decoding="async" className={d.reversed ? "is-reversed" : undefined} />
                    </span>
                  </span>
                </button>
              </div>
            ))}
          </div>

          {!allRevealed && total > 1 && (
            <div className="tarot__reveal">
              <p className="micro">{t.tapToFlip}</p>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setS((p) => ({ ...p, revealed: p.revealed.map(() => true) }))}>
                {t.revealAll}
              </button>
            </div>
          )}

          <div className="tarot__readings">
            {drawn.map((d, i) =>
              s.revealed[i] ? <Reading key={i} tool={tool} lang={lang} data={data} t={t} card={d.card} reversed={d.reversed} position={positions[i]} /> : null,
            )}
          </div>

          {allRevealed && total > 1 && <Prediction drawn={drawn} data={data} topic={tool === "love" ? "amor" : "general"} />}
          {allRevealed && total >= 3 && <Synthesis drawn={drawn} data={data} />}

          {allRevealed && (
            <div className="tarot__next">
              {tool === "daily" && <p className="tarot__kept">{t.dailyKept}</p>}
              <div className="tarot__save">
                <div>
                  <h2 className="h3">{t.saveTitle}</h2>
                  <p>{t.saveText}</p>
                </div>
                <a className="btn btn--gold" href={appUrl(`tool-${tool}`)} data-cta={`tool-${tool}`}>
                  {t.saveCta} <Icon name="arrow" size={18} />
                </a>
              </div>
              {total > 1 && (
                <div className="tarot__deep">
                  <Icon name="lock" size={20} />
                  <div>
                    <h2 className="h4">{t.deepTitle}</h2>
                    <p>{t.deepText}</p>
                    <a className="link-cta" href={plusHref} data-cta={`tool-${tool}-plus`}>
                      {t.deepCta} <Icon name="arrow" size={16} />
                    </a>
                  </div>
                </div>
              )}
              {tool !== "daily" && (
                <button type="button" className="btn btn--ghost tarot__again" onClick={again}>
                  {t.again}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const VERDICT_SLUG = { "muy-favorable": "great", favorable: "good", incierto: "open", obstaculos: "hard", desfavorable: "bad" } as const;

function answerOf(y: YesNo, data: TarotData) {
  return y === "sí" ? data.ui.yes : y === "no" ? data.ui.no : data.ui.maybe;
}

function Reading({
  tool,
  lang,
  data,
  t,
  card,
  reversed,
  position,
}: {
  tool: ToolKey;
  lang: Locale;
  data: TarotData;
  t: Text;
  card: TarotCard;
  reversed: boolean;
  position?: [string, string];
}) {
  const u = data.ui;
  const meaning = reversed ? card.meaningRev : card.meaningUp;
  const day = tool === "daily" ? analyze([{ cardId: card.id, reversed }]).verdict : null;
  return (
    <article className="reading">
      {position && (
        <p className="reading__pos">
          {position[0]} · <span>{position[1]}</span>
        </p>
      )}
      <h2 className="reading__name">
        {card.name}
        {reversed && <em>{u.reversed}</em>}
      </h2>
      <p className="reading__keys">{(reversed ? card.rev : card.up).join(" · ")}</p>
      {day && (
        <p className={`verdict-pill v--${VERDICT_SLUG[day]}`}>
          {u.today}: {u.verdicts[day]}
        </p>
      )}
      {tool === "yesno" && <p className="reading__answer">{answerOf(effectiveYesNo(card.yesNo, reversed), data)}</p>}
      <p className="reading__text">{meaning}</p>
      {tool === "love" && <p className="reading__text reading__text--soft">{card.love}</p>}
      {tool === "daily" && (
        <dl className="reading__facets">
          <div>
            <dt>{u.card.love}</dt>
            <dd>{card.love}</dd>
          </div>
          <div>
            <dt>{u.card.work}</dt>
            <dd>{card.work}</dd>
          </div>
        </dl>
      )}
      {(tool === "daily" || tool === "yesno") && (
        <p className="reading__advice">
          <span>{u.card.advice}</span>
          {card.advice}
        </p>
      )}
      <a className="link-cta reading__more" href={cardUrl(lang, data.meaningsPath, card.slug)}>
        {t.readCard} <Icon name="arrow" size={16} />
      </a>
    </article>
  );
}

/** Veredicto, tendencia y titular: lo que la app enseña gratis tras una consulta (`PredictionPanel`). */
function Prediction({ drawn, data, topic }: { drawn: { card: TarotCard; reversed: boolean }[]; data: TarotData; topic: "amor" | "general" }) {
  const u = data.ui;
  const a = analyze(drawn.map((d) => ({ cardId: d.card.id, reversed: d.reversed })));
  return (
    <section className={`verdict v--${VERDICT_SLUG[a.verdict]}`}>
      <p className="verdict__label">{u.predictionTitle}</p>
      <p className="verdict__value">{u.verdicts[a.verdict]}</p>
      <div className="verdict__row">
        <span>{u.tendency}</span>
        <span>{a.pct}&nbsp;%</span>
      </div>
      <div className="verdict__meter" role="img" aria-label={`${u.tendency}: ${a.pct} %`}>
        <span style={{ width: `${a.pct}%` }} />
      </div>
      <p className="verdict__headline">{u.headline[topic][a.verdict]}</p>
      <details className="verdict__explain">
        <summary>{u.explain.tendencyTitle}</summary>
        <p>{u.explain.tendencyBody}</p>
      </details>
    </section>
  );
}

/** La lectura en conjunto y la idea con la que quedarse (el consejo de la última carta), como en la app. */
function Synthesis({ drawn, data }: { drawn: { card: TarotCard; reversed: boolean }[]; data: TarotData }) {
  const u = data.ui;
  const lines = synthesisLines(drawn, data);
  const closing = drawn[drawn.length - 1].card;
  return (
    <section className="synthesis">
      <h2 className="h3">{u.synthesisTitle}</h2>
      <ul>
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <p className="synthesis__closing">{u.closing}</p>
      <blockquote>{closing.advice}</blockquote>
    </section>
  );
}
