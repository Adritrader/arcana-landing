import { site } from "@/config/site";
import { getPrices } from "@/config/pricing";
import { getDictionary } from "@/i18n";
import { htmlLang, isLocale, type Locale } from "@/i18n/config";
import { Analytics } from "@/components/Analytics";
import { Decks } from "@/components/Decks";
import { Effects } from "@/components/Effects";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Habits } from "@/components/Habits";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Journal } from "@/components/Journal";
import { Divider, Ticker } from "@/components/Ornaments";
import { Pricing } from "@/components/Pricing";
import { Ritual } from "@/components/Ritual";
import { Spreads } from "@/components/Spreads";
import { Starfield } from "@/components/Starfield";
import { Stats } from "@/components/Stats";

function jsonLd(lang: Locale) {
  const t = getDictionary(lang);
  const prices = getPrices(lang);
  const app = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: site.name,
    description: t.meta.description,
    url: site.webAppUrl,
    inLanguage: htmlLang[lang],
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Web",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: { "@type": "Offer", price: "0", priceCurrency: prices.currency },
    publisher: { "@type": "Organization", name: site.company },
    // aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", ratingCount: "1200" }, // ← cuando haya reseñas
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: htmlLang[lang],
    mainEntity: t.faq.items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
  return JSON.stringify([app, faq]).replace(/</g, "\\u003c");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const t = getDictionary(lang);
  const prices = getPrices(lang);

  return (
    <>
      <a className="skip" href="#main">{t.a11y.skip}</a>
      <Starfield />
      <Header lang={lang} t={t} />
      <main id="main">
        <Hero t={t} />
        <Stats t={t} />
        <Ticker items={Object.values(t.spreads.names)} />
        <Ritual t={t} />
        <Spreads t={t} />
        <Decks t={t} />
        <Divider />
        <Habits t={t} />
        <Journal t={t} />
        <Divider />
        <Pricing t={t} prices={prices} />
        <Faq t={t} />
        <FinalCta t={t} />
      </main>
      <Footer lang={lang} t={t} />
      <Analytics lang={lang} />
      <Effects />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(lang) }} />
    </>
  );
}
