"use client";

import { errorText } from "./format";
import { deviceOf, deviceText, originOf, type Acquisition, type Device } from "./people";

/** Piezas comunes de las secciones del panel. */

export function Page({ title, note, actions, children }: { title: string; note?: React.ReactNode; actions?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="viz-page">
      <div className="adm-head">
        <h1 className="adm-h1">{title}</h1>
        {actions && <div className="adm-row">{actions}</div>}
      </div>
      {note && <p className="adm-mute adm-small adm-lead">{note}</p>}
      {children}
    </section>
  );
}

export function Card({ title, note, action, children, className }: { title: string; note?: React.ReactNode; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`adm-card viz-card${className ? ` ${className}` : ""}`}>
      <header className="viz-card__head">
        <div className="adm-row adm-row--spread">
          <h2 className="viz-card__title">{title}</h2>
          {action}
        </div>
        {note && <p className="adm-mute adm-small">{note}</p>}
      </header>
      {children}
    </section>
  );
}

export function Fact({ k, v, hint }: { k: string; v: React.ReactNode; hint?: string }) {
  return (
    <div>
      <dt>{k}</dt>
      <dd>{v}</dd>
      {hint && <dd className="viz-facts__hint">{hint}</dd>}
    </div>
  );
}

export function Problem({ error }: { error: unknown }) {
  if (!error) return null;
  return <p className="adm-error">{typeof error === "string" ? error : errorText(error)}</p>;
}

export function Loading({ what = "Cargando…" }: { what?: string }) {
  return <p className="adm-mute adm-small">{what}</p>;
}

export function Refresh({ onClick, busy }: { onClick: () => void; busy?: boolean }) {
  return (
    <button type="button" className="btn btn--ghost btn--sm" onClick={onClick} disabled={busy}>
      {busy ? "Actualizando…" : "Actualizar"}
    </button>
  );
}

/** Chip de procedencia: «Web · portada», «Instagram», «Directo a la app». */
export function OriginChip({ acquisition }: { acquisition?: Acquisition | null }) {
  const o = originOf(acquisition);
  return (
    <span className={`adm-pill adm-pill--${o.kind}`} title={o.detail ?? undefined}>
      {o.label}
      {o.detail && <span className="adm-pill__detail"> · {o.detail}</span>}
    </span>
  );
}

export function DeviceText({ device }: { device?: Device | null }) {
  const d = deviceOf(device);
  return <span className={d ? undefined : "adm-mute"}>{deviceText(d)}</span>;
}

/** Real / pruebas de Stripe. */
export function ModeSwitch({ live, onChange, hasTest, hasLive }: { live: boolean; onChange: (live: boolean) => void; hasTest: boolean; hasLive: boolean }) {
  if (!hasTest) return null;
  return (
    <div className="adm-row" role="group" aria-label="Datos de Stripe">
      <button type="button" className="adm-chip" aria-pressed={live} onClick={() => onChange(true)} disabled={!hasLive}>
        Reales
      </button>
      <button type="button" className="adm-chip" aria-pressed={!live} onClick={() => onChange(false)}>
        Pruebas
      </button>
    </div>
  );
}
