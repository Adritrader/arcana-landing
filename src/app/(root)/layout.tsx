import type { Metadata } from "next";
import { ogImage, publicRobots, site } from "@/config/site";
import { dictionaries } from "@/i18n";
import { hreflangs, locales, ogLocale } from "@/i18n/config";

/**
 * `/` es el selector de idioma y el `x-default` de la portada: título y descripción propios, para que no repita
 * a `/es/` (Google los veía como dos páginas iguales). La imagen para compartir es la de la versión por defecto.
 */
const title = "Mistique Tarot — Elige tu idioma · Choose your language";
const description =
  "Mistique Tarot en cinco idiomas: la carta del día, tiradas y el significado de las 78 cartas. Español, English, Português, Français, Italiano.";
const image = ogImage("es", dictionaries.es.meta.ogAlt);

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  applicationName: site.name,
  robots: publicRobots,
  openGraph: { type: "website", url: "/", siteName: site.name, title, description, locale: ogLocale.es, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  alternates: {
    canonical: "/",
    languages: { ...hreflangs(Object.fromEntries(locales.map((l) => [l, `/${l}/`]))), "x-default": "/" },
  },
  icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
  verification: { google: site.googleVerification },
};

export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body style={{ margin: 0, background: "#0D0F1F", color: "#F2EFFA", fontFamily: "system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
