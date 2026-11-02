"use client";

import { useState } from "react";
import { storeUrl } from "@/config/site";
import { TRIAL_DAYS, type Prices } from "@/config/pricing";
import { fill, type Dictionary } from "@/i18n";
import { track } from "@/lib/analytics";
import { usePlatform } from "@/lib/platform";
import { Icon } from "./Icon";

type Billing = "annual" | "monthly";

export function Pricing({ t, prices }: { t: Dictionary; prices: Prices }) {
  const p = t.plus;
  const [billing, setBilling] = useState<Billing>("annual");
  const platform = usePlatform();

  // En móvil la suscripción se hace en la tienda; en escritorio, en la web (Stripe).
  const plusStore = platform === "ios" ? "ios" : platform === "android" ? "android" : "web";
  const plusHref =
    plusStore === "web" ? `${storeUrl("web", "plans")}&paywall=${billing}` : storeUrl(plusStore, "plans");

  const change = (b: Billing) => {
    setBilling(b);
    track("landing_billing_toggle", { billing: b });
  };

  return (
    <section id="plus" className="section" data-section="plans" aria-labelledby="plus-title">
      <div className="container">
        <div className="section__head section__head--center">
          <h2 id="plus-title" className="h2">{p.title}</h2>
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

        <div className="plans">
          <article className="plan">
            <header>
              <h3 className="plan__name">{p.freeName}</h3>
              <p className="plan__price">
                <strong>{prices.zero}</strong> <span>{p.freeTagline}</span>
              </p>
            </header>
            <ul className="plan__perks">
              {p.freePerks.map((perk) => (
                <li key={perk}>
                  <Icon name="check" size={18} />
                  {perk}
                </li>
              ))}
            </ul>
            <a className="btn btn--ghost" href={storeUrl("web", "plans_free")} data-cta="plans_free" data-store="web">
              {p.freeCta}
            </a>
          </article>

          <article className="plan plan--plus">
            <span className="plan__badge">{p.badge}</span>
            <header>
              <h3 className="plan__name">
                <Icon name="sparkle" size={18} /> {p.plusName}
              </h3>
              <p className="plan__price" aria-live="polite">
                <strong>{billing === "annual" ? prices.annual : prices.monthly}</strong>{" "}
                <span>{billing === "annual" ? p.perYear : p.perMonth}</span>
              </p>
              <p className="plan__equiv">{billing === "annual" ? fill(p.equivalent, { price: prices.annualPerMonth }) : " "}</p>
            </header>
            <ul className="plan__perks">
              {p.plusPerks.map((perk) => (
                <li key={perk}>
                  <Icon name="check" size={18} />
                  {perk}
                </li>
              ))}
            </ul>
            <a className="btn btn--gold" href={plusHref} data-cta="plans" data-store={plusStore}>
              {billing === "annual" ? fill(p.cta, { days: TRIAL_DAYS }) : p.ctaMonthly}
            </a>
            <p className="micro">
              {billing === "annual"
                ? fill(p.micro, { days: TRIAL_DAYS, price: prices.annual })
                : fill(p.microMonthly, { price: prices.monthly })}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
