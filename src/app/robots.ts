import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

/**
 * Rastreadores de buscadores y asistentes con IA, con permiso explícito. Ya lo tenían con `*`; nombrarlos deja
 * claro que la web quiere salir en sus respuestas, y si algún día se restringe `*`, ellos siguen entrando.
 * Hay tres tipos (ver docs/ESTRATEGIA-SEO.md §10):
 * - **Buscan** para responder con fuentes: OAI-SearchBot (ChatGPT), Claude-SearchBot, PerplexityBot…
 * - **Abren una página** porque un usuario la pide en el chat: ChatGPT-User, Claude-User, Perplexity-User…
 * - **Entrenan** modelos: GPTBot, ClaudeBot, Google-Extended (Gemini), Applebot-Extended, CCBot…
 *   Para no ceder los textos al entrenamiento, quitar estos y añadir para ellos una regla `disallow: "/"`.
 * Google (AI Overviews) y Bing (Copilot y la búsqueda de ChatGPT) usan sus rastreadores de siempre, que entran por `*`.
 */
const AI_BOTS = [
  // OpenAI
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  // Anthropic
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google (Gemini) y Apple (Apple Intelligence): no son rastreadores aparte, sino permisos que leen Googlebot y Applebot
  "Google-Extended",
  "Applebot-Extended",
  // Otros asistentes
  "DuckAssistBot",
  "MistralAI-User",
  "meta-externalagent",
  "Amazonbot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/admin/" },
      { userAgent: AI_BOTS, allow: "/", disallow: "/admin/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
