/**
 * Isotipo provisional. Sustituir por el icono de la app (`assets/images/icon.png`)
 * copiándolo a `public/icon.png` y cambiando este componente por un <img>.
 */
export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="logo">
      <rect width="32" height="32" rx="8" fill="#171A35" />
      <rect x="0.5" y="0.5" width="31" height="31" rx="7.5" fill="none" stroke="rgba(232,207,154,.45)" />
      <path d="M19.5 9.5a7.5 7.5 0 1 0 0 13 6 6 0 1 1 0-13z" fill="#E8CF9A" />
      <path d="M22 8l.6 1.6 1.6.6-1.6.6L22 12.4l-.6-1.6-1.6-.6 1.6-.6z" fill="#B9A7FF" />
    </svg>
  );
}
