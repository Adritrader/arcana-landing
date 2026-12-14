/**
 * Isotipo de Mistique: un ojo que todo lo ve con una estrella por pupila y tres rayos.
 * Sin degradados ni ids, así puede repetirse en la misma página (cabecera y pie).
 * El mismo dibujo está en `public/icon.svg` (favicon).
 */
export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="logo">
      <rect width="32" height="32" rx="9" fill="#15132E" />
      <rect x="0.5" y="0.5" width="31" height="31" rx="8.5" fill="none" stroke="rgba(232,207,154,.5)" />
      <g stroke="#E8CF9A" strokeLinecap="round" fill="none">
        <path d="M5.5 17.5c3-4.6 6.6-6.9 10.5-6.9s7.5 2.3 10.5 6.9c-3 4.6-6.6 6.9-10.5 6.9s-7.5-2.3-10.5-6.9z" strokeWidth="1.4" />
        <path d="M16 5.6v2.2M10.2 7.4l1 1.8M21.8 7.4l-1 1.8" strokeWidth="1.3" />
      </g>
      <circle cx="16" cy="17.5" r="4.4" fill="#2B2560" stroke="#B9A7FF" strokeWidth="1" />
      <path d="M16 14.4l.8 2.3 2.3.8-2.3.8-.8 2.3-.8-2.3-2.3-.8 2.3-.8z" fill="#F7E9C6" />
    </svg>
  );
}

/** Logotipo completo: isotipo + «MISTIQUE» con «TAROT» debajo. */
export function Brand({ href, size }: { href: string; size?: number }) {
  return (
    <a href={href} className="brand" aria-label="Mistique Tarot">
      <Logo size={size} />
      <span className="brand__word" aria-hidden="true">
        Mistique
        <small>Tarot</small>
      </span>
    </a>
  );
}
