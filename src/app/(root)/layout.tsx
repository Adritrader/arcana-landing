import type { Metadata } from "next";
import { ogImage, publicRobots, site } from "@/config/site";
import { dictionaries } from "@/i18n";
import { htmlLang, locales } from "@/i18n/config";

// `/` es lo que más se comparte: lleva la descripción y la imagen de la versión por defecto (español).
const t = dictionaries.es.meta;
const image = ogImage("es", t.ogAlt);

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: t.title,
  description: t.description,
  applicationName: site.name,
  robots: publicRobots,
  openGraph: { type: "website", url: "/", siteName: site.name, title: t.title, description: t.description, locale: htmlLang.es, images: [image] },
  twitter: { card: "summary_large_image", title: t.title, description: t.description, images: [image] },
  alternates: {
    canonical: "/",
    languages: { ...Object.fromEntries(locales.map((l) => [htmlLang[l], `/${l}/`])), "x-default": "/" },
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
