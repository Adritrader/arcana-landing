import { site } from "@/config/site";
import { PLAN_PRICES, getPrices } from "@/config/pricing";
import { orgNode, toJsonLd } from "@/lib/jsonld";
import { getDictionary } from "@/i18n";
import { htmlLang, isLocale, locales, type Locale } from "@/i18n/config";
import { Analytics } from "@/components/Analytics";
import { LaunchOffer } from "@/components/LaunchOffer";
import { Decks } from "@/components/Decks";
import { Effects } from "@/components/Effects";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Habits } from "@/components/Habits";
import { Learn } from "@/components/Learn";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Divider } from "@/components/Ornaments";
import { Pricing } from "@/components/Pricing";
import { Ritual } from "@/components/Ritual";
import { Spreads } from "@/components/Spreads";
import { Starfield } from "@/components/Starfield";
import { Stats } from "@/components/Stats";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/**
 * Los tres planes como ofertas. En la página, el precio mensual solo aparece al pulsar «Mensual» (estado del
 * navegador): los rastreadores de IA no ejecutan JavaScript y sin esto solo verían el anual.
 */
function offers(lang: Locale) {
  const t = getDictionary(lang);
  const { currency } = getPrices(lang);
  const plan = (name: string, price: number, billingDuration?: string) => ({
    "@type": "Offer",
    name,
    price: price.toFixed(2),
    priceCurrency: currency,
    ...(billingDuration
      ? { priceSpecification: { "@type": "UnitPriceSpecification", price: price.toFixed(2), priceCurrency: currency, billingDuration } }
      : {}),
  });
  return [
    plan(t.plus.freeName, 0),
    plan(`${t.plus.plusName} · ${t.plus.monthly}`, PLAN_PRICES.monthly, "P1M"),
    plan(`${t.plus.plusName} · ${t.plus.annual}`, PLAN_PRICES.annual, "P1Y"),
  ];
}

function jsonLd(lang: Locale) {
  const t = getDictionary(lang);
  const org = {
    ...orgNode(),
    description: t.meta.description,
    email: site.contactEmail,
    // El titular que figura en el aviso legal.
    parentOrganization: { "@type": "Organization", name: site.company },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: site.contactEmail,
      availableLanguage: locales.map((l) => htmlLang[l]),
    },
    ...(site.social.length ? { sameAs: site.social } : {}),
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: `${site.url}/${lang}/`,
    description: t.meta.description,
    inLanguage: htmlLang[lang],
    publisher: { "@id": org["@id"] },
  };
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
    offers: offers(lang),
    publisher: { "@id": org["@id"] },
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
  return toJsonLd([org, website, app, faq]);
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
        <Hero lang={lang} t={t} />
        <Stats t={t} />
        <Ritual t={t} />
        <Spreads t={t} />
        <Decks t={t} />
        <Divider />
        <Habits t={t} />
        <Divider />
        <Pricing lang={lang} t={t} prices={prices} />
        <Learn lang={lang} t={t} />
        <Faq t={t} />
        <FinalCta lang={lang} t={t} />
      </main>
      <Footer lang={lang} t={t} />
      <Analytics lang={lang} />
      <LaunchOffer t={t.offer} from={{ lang, page: "home" }} price={prices.annual} />
      <Effects />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(lang) }} />
    </>
  );
}
