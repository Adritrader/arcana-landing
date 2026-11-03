/* eslint-disable @next/next/no-img-element */
import { majorCard } from "@/config/content";
import { storeUrl } from "@/config/site";
import type { Dictionary } from "@/i18n";
import { Icon } from "./Icon";
import { Moon } from "./Moon";
import { StoreButtons } from "./StoreButtons";

/** Cartas decorativas a los lados (solo escritorio): [carpeta, arcano]. */
const sideCards = [
  ["piamontes-1865", 18],
  ["rws-1909", 17],
  ["parisino-1600", 10],
  ["marsella-1701", 21],
] as const;

export function FinalCta({ t, qrSvg }: { t: Dictionary; qrSvg: string }) {
  const f = t.final;
  return (
    <section className="final" data-section="final" aria-labelledby="final-title">
      <div className="final__cards" aria-hidden="true">
        {sideCards.map(([folder, n], i) => (
          <img key={folder} src={majorCard(folder, n)} alt="" width={300} height={530} loading="lazy" decoding="async" className={`final__card final__card--${i}`} />
        ))}
      </div>
      <div className="container final__inner">
        <Moon phases={f.phases} template={f.moon} />
        <h2 id="final-title" className="display display--sm">{f.title}</h2>
        <p className="lead">{f.text}</p>
        <StoreButtons stores={t.stores} cta="final" qrSvg={qrSvg} qrLabel={t.a11y.qr} />
        <a className="link-cta" href={storeUrl("web", "final_web")} data-cta="final_web" data-store="web">
          {f.web} <Icon name="arrow" size={16} />
        </a>
      </div>
    </section>
  );
}
