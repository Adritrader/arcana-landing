"use client";

import { site } from "@/config/site";
import type { Dictionary } from "@/i18n";
import { track } from "@/lib/analytics";
import { Icon } from "./Icon";
import { Chapter } from "./Ornaments";

/** Acordeón con <details>/<summary>: accesible y funcional sin JS. El JSON-LD FAQPage va en la página. */
export function Faq({ t }: { t: Dictionary }) {
  return (
    <section id="faq" className="section section--ink" data-section="faq" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-layout__head">
          <Chapter n="VII">{t.faq.eyebrow}</Chapter>
          <h2 id="faq-title" className="h2">{t.faq.title}</h2>
          <p className="micro">
            {t.footer.contact}: <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </p>
        </div>
        <div className="faq">
          {t.faq.items.map((item) => (
            <details
              key={item.id}
              className="faq__item"
              onToggle={(e) => {
                if ((e.currentTarget as HTMLDetailsElement).open) track("landing_faq_open", { id: item.id });
              }}
            >
              <summary>
                <span>{item.q}</span>
                <Icon name="right" size={18} className="faq__chev" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
