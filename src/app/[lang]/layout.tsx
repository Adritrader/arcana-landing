import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@/styles/globals.css";
import { fontVariables } from "@/styles/fonts";
import { ogImage, publicRobots, site } from "@/config/site";
import { CookieBanner } from "@/components/CookieBanner";
import { GoogleTagManager } from "@/components/GoogleTagManager";
import { getDictionary } from "@/i18n";
import { htmlLang, isLocale, locales } from "@/i18n/config";
import { pageUrl } from "@/i18n/pages";

export const dynamicParams = false;
// Sin `generateStaticParams` aquí: cada página genera sus idiomas («de abajo arriba»), porque con
// `output: export` una ruta hija no puede devolver una lista vacía para un idioma (el blog solo existe en algunos).

export const viewport: Viewport = {
  themeColor: "#0D0F1F",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [htmlLang[l], `/${l}/`]));
  languages["x-default"] = "/";
  const image = ogImage(lang, t.meta.ogAlt);

  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    applicationName: site.name,
    robots: publicRobots,
    alternates: { canonical: `/${lang}/`, languages },
    openGraph: {
      type: "website",
      url: `/${lang}/`,
      siteName: site.name,
      title: t.meta.title,
      description: t.meta.description,
      locale: htmlLang[lang].replace("-", "_"),
      alternateLocale: locales.filter((l) => l !== lang).map((l) => htmlLang[l].replace("-", "_")),
      images: [image],
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description, images: [image] },
    icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
    verification: { google: site.googleVerification },
  };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <html lang={htmlLang[lang]} dir="ltr" className={fontVariables}>
      <head>
        <GoogleTagManager />
      </head>
      <body>
        {children}
        <CookieBanner t={t.consent} policyHref={pageUrl("cookies", lang)} />
      </body>
    </html>
  );
}
