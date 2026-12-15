import { site } from "@/config/site";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { pageUrl } from "@/i18n/pages";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icon";
import { NewsletterForm } from "./NewsletterForm";
import { MoonPhases } from "./Ornaments";

function Crumbs({ lang, t, current }: { lang: Locale; t: Dictionary; current: string }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <a href={`/${lang}/`}>{t.pages.home}</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}

const perkIcons = ["moon", "sparkle", "crown"];

export function NewsletterPage({ lang, t }: { lang: Locale; t: Dictionary }) {
  const n = t.pages.newsletter;
  return (
    <div className="subpage">
      <header className="page-hero page-hero--center">
        <Crumbs lang={lang} t={t} current={n.eyebrow} />
        <MoonPhases className="phases page-hero__phases" size={14} />
        <p className="eyebrow">{n.eyebrow}</p>
        <h1 className="display display--sm page-hero__title">{n.title}</h1>
        <p className="lead">{n.lead}</p>
      </header>

      <div className="nl-layout">
        <div className="nl-card portal">
          <span className="portal__rays" aria-hidden="true" />
          <span className="nl-card__sigil" aria-hidden="true">
            <Icon name="moon" size={28} />
          </span>
          <NewsletterForm t={n} lang={lang} privacyHref={pageUrl("privacy", lang)} />
        </div>
        <ul className="perks">
          {n.perks.map((p, i) => (
            <li key={p.title} className="perk">
              <span className="perk__icon">
                <Icon name={perkIcons[i]} size={22} />
              </span>
              <div>
                <p className="h4">{p.title}</p>
                <p className="perk__text">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const topicIcons = ["help", "card", "lock", "quill"];

export function ContactPage({ lang, t }: { lang: Locale; t: Dictionary }) {
  const c = t.pages.contact;
  return (
    <div className="subpage">
      <header className="page-hero">
        <Crumbs lang={lang} t={t} current={c.eyebrow} />
        <p className="eyebrow">{c.eyebrow}</p>
        <h1 className="display display--sm page-hero__title">{c.title}</h1>
        <p className="lead">{c.lead}</p>
      </header>

      <ul className="topics">
        {c.topics.map((tp, i) => (
          <li key={tp.subject} className="topic">
            <span className="perk__icon">
              <Icon name={topicIcons[i]} size={22} />
            </span>
            <p className="h4">{tp.title}</p>
            <p className="perk__text">{tp.text}</p>
            <a className="link-cta" href={`mailto:${site.contactEmail}?subject=${encodeURIComponent(`[Mistique] ${tp.subject}`)}`}>
              {c.write} <Icon name="arrow" size={18} />
            </a>
          </li>
        ))}
      </ul>

      <div className="contact-layout">
        <ContactForm t={c} />
        <aside className="contact-direct">
          <p className="micro">{c.direct}</p>
          <a className="contact-direct__mail" href={`mailto:${site.contactEmail}`}>
            {site.contactEmail}
          </a>
          <p className="micro">{site.company}</p>
        </aside>
      </div>
    </div>
  );
}
