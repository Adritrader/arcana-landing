import type { NextConfig } from "next";

/**
 * Export estático: genera /out con HTML plano por idioma (/es/, /en/, /pt/, /fr/, /it/).
 * Google lo indexa sin ejecutar JS y se despliega en Firebase Hosting igual que las
 * páginas de cartas de `npm run seo`.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // `next build` avisa y propone actualizar cuando la versión instalada tiene un aviso de seguridad publicado.
    agentUpgrade: "security",
  },
};

export default nextConfig;
