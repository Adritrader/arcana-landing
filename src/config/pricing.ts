import type { Locale } from "@/i18n/config";
import { htmlLang } from "@/i18n/config";

/**
 * ÚNICA fuente de precios de la landing (brief §3.9: no escribirlos a mano en los textos).
 *
 * Mistique cobra en **euros en todos los idiomas**: la app usa un único precio de Stripe por plan
 * (`STRIPE_PRICE_MONTHLY` / `STRIPE_PRICE_YEARLY` en sus functions), así que la landing enseña esa
 * misma moneda, con el formato de número de cada idioma (39,99 € · €39.99 · € 39,99).
 *
 * Importes recomendados en la auditoría de diciembre de 2026: 5,99 €/mes y 39,99 €/año.
 * Mantenerlos iguales que en Stripe: hasta crear allí esos precios (docs/TAREAS-MANUALES.md, M5), la app cobra otros.
 */
const CURRENCY = "EUR";
const prices = { monthly: 5.99, annual: 39.99 };

export const TRIAL_DAYS = 7;

export function getPrices(locale: Locale) {
  const currency = CURRENCY;
  const { monthly, annual } = prices;
  const fmt = new Intl.NumberFormat(htmlLang[locale], { style: "currency", currency });
  const savePct = Math.round((1 - annual / (monthly * 12)) * 100);
  return {
    currency,
    monthly: fmt.format(monthly),
    annual: fmt.format(annual),
    /** Lo que costaría un año pagando mes a mes (se muestra tachado junto al anual). */
    monthlyYear: fmt.format(monthly * 12),
    annualPerMonth: fmt.format(Math.floor((annual / 12) * 100) / 100),
    zero: fmt.format(0).replace(/[.,]00/, ""),
    savePct,
  };
}
export type Prices = ReturnType<typeof getPrices>;
