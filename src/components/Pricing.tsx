"use client";

import { useState } from "react";
import { appUrl } from "@/config/site";
import { TRIAL_DAYS, type Prices } from "@/config/pricing";
import { fill, type Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { track } from "@/lib/analytics";
import { Icon } from "./Icon";
import { Chapter } from "./Ornaments";

type Billing = "annual" | "monthly";

const trustIcons = ["check", "lock", "globe"] as const;

export function Pricing({ lang, t, prices }: { lang: Locale; t: Dictionary; prices: Prices }) {
  const p = t.plus;
  const [billing, setBilling] = useState<Billing>("annual");
  const annual = billing === "annual";
  // El titular son dos frases: la segunda va en su propia línea, en dorado.
  const [titleA, titleB] = p.title.split(/(?<=\.)\s+/);

  // La suscripción se hace en la app web (Stripe): abre directamente el paywall del plan elegido.
  const plusHref = appUrl("pricing", { lang, page: "home" }, { paywall: billing });

  const change = (b: Billing) => {
    setBilling(b);
    track("billing_toggle", { billing: b });
  };

  return (
    <section id="plus" className="section" data-section="plans" aria-labelledby="plus-title">
      <div className="container">
        <div className="section__head section__head--center">
          <Chapter n="V">{p.eyebrow}</Chapter>
          <h2 id="plus-title" className="h2">
            {titleA}
            {titleB && (
              <>
                <br />
                <em className="h2__accent">{titleB}</em>
              </>
            )}
          </h2>
          <p className="lead">{p.lead}</p>
        </div>

        <div className="billing" role="radiogroup" aria-label={p.billing}>
          {(["annual", "monthly"] as const).map((b) => (
            <button
              key={b}
              type="button"
              role="radio"
              aria-checked={billing === b}
              className={billing === b ? "is-active" : undefined}
              onClick={() => change(b)}
            >
              {b === "annual" ? p.annual : p.monthly}
              {b === "annual" && prices.savePct > 0 && <span className="billing__save">{fill(p.save, { pct: prices.savePct })}</span>}
            </button>
          ))}
        </div>

        {/* Cada plan ocupa 3 filas de una subgrid: cabecera, botón y ventajas quedan alineados entre tarjetas. */}
        <div className="plans">
          <article className="plan plan--plus">
            <span className="plan__badge">{p.badge}</span>
            <header className="plan__head">
              <h3 className="plan__name">
                <Icon name="sparkle" size={20} /> {p.plusName}
              </h3>
              <p className="plan__desc">{p.plusDesc}</p>
              <p className="plan__price" aria-live="polite">
                <strong>{annual ? prices.annual : prices.monthly}</strong>
                <span>{annual ? p.perYear : p.perMonth}</span>
              </p>
              <p className="plan__sub">
                {annual ? (
                  <>
                    {prices.savePct > 0 && <s>{prices.monthlyYear}</s>}
                    <span>{fill(p.equivalent, { price: prices.annualPerMonth })}</span>
                  </>
                ) : (
                  p.billedMonthly
                )}
              </p>
            </header>
            <a className="btn btn--gold" href={plusHref} data-cta="pricing" data-plan={billing}>
              {annual ? fill(p.cta, { days: TRIAL_DAYS }) : p.ctaMonthly}
            </a>
            <div className="plan__body">
              <p className="plan__intro">{p.plusIntro}</p>
              <ul className="plan__perks">
                {p.plusPerks.map((perk) => (
                  <li key={perk}>
                    <Icon name="check" size={18} />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="plan">
            <header className="plan__head">
              <h3 className="plan__name">{p.freeName}</h3>
              <p className="plan__desc">{p.freeDesc}</p>
              <p className="plan__price">
                <strong>{prices.zero}</strong>
                <span>{p.freeTagline}</span>
              </p>
              <p className="plan__sub">{p.freeNote}</p>
            </header>
            <a className="btn btn--ghost" href={appUrl("pricing", { lang, page: "home" })} data-cta="pricing">
              {p.freeCta}
            </a>
            <div className="plan__body">
              <p className="plan__intro">{p.freeIntro}</p>
              <ul className="plan__perks">
                {p.freePerks.map((perk) => (
                  <li key={perk}>
                    <Icon name="check" size={18} />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        <ul className="plans__trust">
          {p.trust.map((item, i) => (
            <li key={item}>
              <Icon name={trustIcons[i]} size={16} />
              {item}
            </li>
          ))}
        </ul>
        {annual && <p className="micro micro--center">{fill(p.micro, { days: TRIAL_DAYS, price: prices.annual })}</p>}
      </div>
    </section>
  );
}
