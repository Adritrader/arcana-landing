import type { Metadata } from "next";
import { site } from "@/config/site";
import { htmlLang, locales } from "@/i18n/config";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Mistique Tarot",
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
