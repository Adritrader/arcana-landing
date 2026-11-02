import { storeUrl } from "@/config/site";
import type { Dictionary } from "@/i18n";
import { Icon } from "./Icon";
import { Moon } from "./Moon";
import { StoreButtons } from "./StoreButtons";

export function FinalCta({ t }: { t: Dictionary }) {
  const f = t.final;
  return (
    <section className="final" data-section="final" aria-labelledby="final-title">
      <div className="container final__inner">
        <Moon phases={f.phases} template={f.moon} />
        <h2 id="final-title" className="display display--sm">{f.title}</h2>
        <p className="lead">{f.text}</p>
        <StoreButtons stores={t.stores} cta="final" />
        <a className="link-cta" href={storeUrl("web", "final_web")} data-cta="final_web" data-store="web">
          {f.web} <Icon name="arrow" size={16} />
        </a>
      </div>
    </section>
  );
}
