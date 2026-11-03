/* eslint-disable @next/next/no-img-element */
import { majorCard } from "@/config/content";
import { storeUrl } from "@/config/site";
import { fill, type Dictionary } from "@/i18n";
import { Astrolabe } from "./Astrolabe";
import { CardArt, CardBack } from "./CardArt";
import { FlipOnView } from "./FlipOnView";
import { Icon } from "./Icon";
import { StoreButtons } from "./StoreButtons";

export function Hero({ t, qrSvg }: { t: Dictionary; qrSvg: string }) {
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
          <p className="eyebrow">{h.eyebrow}</p>
          <h1 id="hero-title" className="display">{h.title}</h1>
          <p className="hero__subtitle">{h.subtitle}</p>

          <div className="hero__ctas" id="descargar">
            <p className="hero__cta-label">{h.ctaStore} <Icon name="arrow" size={16} /></p>
            <StoreButtons stores={t.stores} cta="hero_store" qrSvg={qrSvg} qrLabel={t.a11y.qr} />
            <a className="link-cta" href={storeUrl("web", "hero_web")} data-cta="hero_web" data-store="web">
              {h.ctaWeb} <Icon name="arrow" size={16} />
            </a>
          </div>
          <p className="micro">{h.micro}</p>
        </div>

        <div className="hero__visual">
          <div className="hero__astro">
            <Astrolabe />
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
