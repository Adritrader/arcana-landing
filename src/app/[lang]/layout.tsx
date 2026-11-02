import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/instrument-sans/600.css";
import "@/styles/globals.css";
import { site } from "@/config/site";
import { getDictionary } from "@/i18n";
import { htmlLang, isLocale, locales } from "@/i18n/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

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

  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    applicationName: site.name,
    alternates: { canonical: `/${lang}/`, languages },
    openGraph: {
      type: "website",
      url: `/${lang}/`,
      siteName: site.name,
      title: t.meta.title,
      description: t.meta.description,
      locale: htmlLang[lang].replace("-", "_"),
      alternateLocale: locales.filter((l) => l !== lang).map((l) => htmlLang[l].replace("-", "_")),
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
    icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
    // Smart App Banner de iOS (brief §5). Solo si hay ID real.
    other: site.iosAppId ? { "apple-itunes-app": `app-id=${site.iosAppId}` } : undefined,
  };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={htmlLang[lang]} dir="ltr">
      <body>{children}</body>
    </html>
  );
}
