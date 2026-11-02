"use client";

import { storeUrl } from "@/config/site";
import { usePlatform } from "@/lib/platform";

/** Botón «Descargar» de la barra: en móvil va directo a su tienda; en escritorio baja a los badges + QR. */
export function DownloadLink({ label }: { label: string }) {
  const platform = usePlatform();
  const store = platform === "ios" ? "ios" : platform === "android" ? "android" : undefined;
  const href = store ? storeUrl(store, "nav") : "#descargar";
  return (
    <a className="btn btn--gold btn--sm" href={href} data-cta="nav" data-store={store ?? "anchor"}>
      {label}
    </a>
  );
}
