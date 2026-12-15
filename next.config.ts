import type { NextConfig } from "next";

/**
 * Export estático: genera /out con HTML plano por idioma (/es/, /en/, /pt/, /fr/, /it/).
 * Google lo indexa sin ejecutar JS. Se publica en Vercel (cada push a `main`); las cabeceras
 * HTTP (seguridad y caché) están en `vercel.json`.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // 404 propia para todo el sitio (`app/global-not-found.tsx`): hay varios layouts raíz.
    globalNotFound: true,
    // `next build` avisa y propone actualizar cuando la versión instalada tiene un aviso de seguridad publicado.
    agentUpgrade: "security",
  },
};

export default nextConfig;
