import type { Locale } from "@/i18n/config";
import { htmlLang } from "@/i18n/config";

/**
 * ÚNICA fuente de precios de la landing (brief §3.9: no escribirlos a mano en los textos).
 *
 * Mantener sincronizado con los productos de RevenueCat / Stripe. Si en el futuro se
 * exponen por API, basta con sustituir `getPrices()` por la llamada en tiempo de build.
 *
 * ⚠️ Valores de EJEMPLO: revisar antes de publicar.
 */
type Currency = "EUR" | "USD" | "BRL";

const prices: Record<Currency, { monthly: number; annual: number }> = {
  EUR: { monthly: 4.99, annual: 29.99 },
  USD: { monthly: 4.99, annual: 29.99 },
  BRL: { monthly: 19.9, annual: 119.9 },
};

/** Moneda por defecto de cada versión de la landing. */
const currencyByLocale: Record<Locale, Currency> = {
  es: "EUR",
  en: "USD",
  pt: "BRL",
  fr: "EUR",
  it: "EUR",
};

export const TRIAL_DAYS = 7;

export function getPrices(locale: Locale) {
  const currency = currencyByLocale[locale];
  const { monthly, annual } = prices[currency];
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
