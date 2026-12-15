/* eslint-disable @next/next/no-img-element */
import { majorCard } from "@/config/content";
import { webAppHost } from "@/config/site";
import { fill, type Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { pageUrl } from "@/i18n/pages";
import { Astrolabe } from "./Astrolabe";
import { CardArt, CardBack } from "./CardArt";
import { FlipOnView } from "./FlipOnView";
import { Icon } from "./Icon";
import { MoonChip } from "./MoonChip";

/** Motas de polvo de estrellas que suben tras el móvil: [x %, retraso s, duración s, tamaño px]. */
const motes = [
  [8, 0, 9, 2], [18, 3.2, 11, 1.5], [27, 6.1, 8, 2.5], [36, 1.4, 12, 1.5], [45, 4.8, 10, 2],
  [54, 7.5, 9, 1.5], [63, 2.2, 11, 2.5], [72, 5.6, 8, 1.5], [81, 0.8, 12, 2], [90, 3.9, 10, 1.5],
] as const;

/** Titular palabra a palabra: lo que va tras la coma, en cursiva dorada (todos los idiomas siguen ese patrón). */
function Title({ text }: { text: string }) {
  const cut = text.indexOf(",");
  const parts = cut > 0 ? [text.slice(0, cut + 1), text.slice(cut + 1).trim()] : [text];
  let i = 0;
  return (
    <h1 id="hero-title" className="display hero__title">
      {parts.map((part, p) => (
        <span key={p} className={p ? "hero__accent" : undefined}>
          {part.split(" ").map((word, k) => (
            <span key={k}>
              {k > 0 && " "}
              <span className="word" style={{ "--i": i++ } as React.CSSProperties}>
                {word}
              </span>
            </span>
          ))}
          {p === 0 && parts.length > 1 && " "}
        </span>
      ))}
    </h1>
  );
}

export function Hero({ lang, t }: { lang: Locale; t: Dictionary }) {
  const h = t.hero;
  return (
    <section className="hero" data-section="hero" aria-labelledby="hero-title">
      <div className="hero__aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="container hero__grid">
        <div className="hero__copy">
          <MoonChip phases={t.final.phases} template={t.final.moon} />
          <p className="eyebrow hero__eyebrow">{h.eyebrow}</p>
          <Title text={h.title} />
          <p className="hero__subtitle">{h.subtitle}</p>

          <div className="hero__ctas">
            <a className="btn btn--gold btn--lg btn--aura" href={pageUrl("daily", lang)} data-cta="hero">
              {h.cta} <Icon name="arrow" size={18} />
            </a>
            <p className="hero__cta-note">
              <Icon name="globe" size={16} /> {h.ctaNote}
            </p>
          </div>
          <p className="micro">{h.micro}</p>
        </div>

        <div className="hero__visual">
          <div className="hero__astro">
            <Astrolabe />
          </div>
          <div className="motes" aria-hidden="true">
            {motes.map(([x, d, s, z], i) => (
              <span key={i} style={{ "--x": `${x}%`, "--md": `${d}s`, "--s": `${s}s`, "--z": `${z}px` } as React.CSSProperties} />
            ))}
          </div>
          <div className="hero__cards" aria-hidden="true">
            <img src={majorCard("rws-1909", 19)} alt="" width={300} height={530} decoding="async" className="hero__card hero__card--l" />
            <img src={majorCard("marsella-1701", 1)} alt="" width={300} height={530} decoding="async" className="hero__card hero__card--r" />
          </div>
          <div className="phone" role="img" aria-label={t.a11y.phoneAlt}>
            <div className="phone__screen">
              <div className="phone__status" aria-hidden="true">
                <span>9:41</span>
                <span className="phone__island" />
                <span className="phone__icons" />
              </div>
              <div className="phone__url" aria-hidden="true">
                <Icon name="lock" size={11} />
                {webAppHost}
              </div>
              <div className="phone__app" aria-hidden="true">
                <div className="phone__top">
                  <strong>{h.phoneToday}</strong>
                  <span className="pill pill--lilac">
                    <Icon name="flame" size={14} /> {fill(h.streak, { n: 12 })}
                  </span>
                </div>
                <FlipOnView className="flip flip--hero" delay={900}>
                  <div className="flip__inner">
                    <div className="flip__face flip__back">
                      <CardBack />
                    </div>
                    <div className="flip__face flip__front">
                      <CardArt style="celeste" label={h.cardName} id="hero" />
                    </div>
                  </div>
                </FlipOnView>
                <div className="phone__reading">
                  <p className="phone__card-name">{h.cardName}</p>
                  <p className="phone__keywords">{h.cardKeyword}</p>
                  <p className="phone__advice">{t.ritual.demoAdvice}</p>
                  <p className="phone__hint">{h.phoneHint}</p>
                </div>
                <div className="phone__tabs">
                  <span className="is-active" />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
          <div className="hero__glow" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
