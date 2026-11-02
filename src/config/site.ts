import type { Locale } from "@/i18n/config";

/**
 * Configuración central de la landing. Todo lo que cambia entre entornos sale de
 * variables de entorno (ver `.env.example`); lo demás se edita aquí, en un solo sitio.
 */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://arcana.app").replace(/\/$/, ""),
  name: "Arcana",
  company: "VD Digital Solutions",
  iosAppId: process.env.NEXT_PUBLIC_IOS_APP_ID || "",
  androidPackage: process.env.NEXT_PUBLIC_ANDROID_PACKAGE || "",
  webAppUrl: process.env.NEXT_PUBLIC_WEB_APP_URL || "/app/",
  contactEmail: "hola@arcana.app",
};

/** Rutas ya existentes en la web pública (índice SEO de `npm run seo` y páginas legales). */
export const paths = {
  meanings: (l: Locale) => `/${l}/tarot/`,
  terms: (l: Locale) => `/${l}/terminos/`,
  privacy: (l: Locale) => `/${l}/privacidad/`,
};

export type Store = "ios" | "android" | "web";

/** Cada CTA lleva su propio `utm_content` para unir el embudo landing → app_open → daily_reveal. */
export function storeUrl(store: Store, cta: string): string {
  const content = encodeURIComponent(cta);
  if (store === "ios") {
    // `ct` = campaign token de App Store Connect (App Analytics → Campaigns)
    const id = site.iosAppId || "0000000000";
    return `https://apps.apple.com/app/id${id}?pt=landing&ct=${content}&mt=8`;
  }
  if (store === "android") {
    const pkg = site.androidPackage || "com.example.arcana";
    const referrer = encodeURIComponent(`utm_source=landing&utm_medium=web&utm_content=${cta}`);
    return `https://play.google.com/store/apps/details?id=${pkg}&referrer=${referrer}`;
  }
  const sep = site.webAppUrl.includes("?") ? "&" : "?";
  return `${site.webAppUrl}${sep}utm_source=landing&utm_medium=web&utm_content=${content}`;
}
