"use client";

import { storeUrl } from "@/config/site";
import type { Dictionary } from "@/i18n";
import { usePlatform } from "@/lib/platform";
import { AppleMark, PlayMark } from "./Icon";

type Props = {
  stores: Dictionary["stores"];
  /** valor de `cta` en analítica y `utm_content` (hero_store, final…) */
  cta: string;
  /** SVG del QR (generado en build). Solo se muestra en escritorio. */
  qrSvg?: string;
  qrLabel?: string;
};

/**
 * Badges de tienda según plataforma (brief §3.2):
 * iOS → App Store primero · Android → Google Play primero · Escritorio → ambos + QR.
 * El HTML estático lleva los dos, para Google y para usuarios sin JS.
 */
export function StoreButtons({ stores, cta, qrSvg, qrLabel }: Props) {
  const platform = usePlatform();
  const ios = (
    <a key="ios" className="store-btn" href={storeUrl("ios", cta)} data-cta={cta} data-store="ios" rel="noopener">
      <AppleMark />
      <span>
        <small>{stores.iosTop}</small>
        <strong>{stores.ios}</strong>
      </span>
    </a>
  );
  const android = (
    <a key="android" className="store-btn" href={storeUrl("android", cta)} data-cta={cta} data-store="android" rel="noopener">
      <PlayMark />
      <span>
        <small>{stores.androidTop}</small>
        <strong>{stores.android}</strong>
      </span>
    </a>
  );

  const ordered = platform === "android" ? [android, ios] : [ios, android];

  return (
    <div className="stores" data-platform={platform ?? "unknown"}>
      <div className="stores__badges">
        {ordered.map((el, i) => (
          <div key={el.key} className={i === 1 && platform && platform !== "desktop" ? "stores__secondary" : undefined}>
            {el}
          </div>
        ))}
      </div>
      {qrSvg && (
        <figure className="stores__qr" aria-label={qrLabel}>
          <span dangerouslySetInnerHTML={{ __html: qrSvg }} />
          <figcaption>{qrLabel}</figcaption>
        </figure>
      )}
    </div>
  );
}
