import { countryOfZone } from "./zones";

/**
 * De dónde llega cada usuario, con qué dispositivo y desde qué país, en palabras.
 *
 * - Procedencia: `users/{uid}.acquisition` (la escribe el cálculo nocturno con la primera sesión
 *   medida de la cuenta) o, si aún no está, la primera sesión (`users/{uid}/sessions`). Solo hay
 *   sesiones de quien aceptó la analítica; si no, «Sin datos» (y queda lo que contestó en la bienvenida).
 * - Dispositivo: `activity.device` (última sesión medida) o el de la procedencia.
 * - País: de la zona horaria del perfil (`zones.ts`).
 */

export type Acquisition = {
  source?: string | null;
  medium?: string | null;
  campaign?: string | null;
  referrer?: string | null;
  platform?: string | null;
  os?: string | null;
  display?: string | null;
  date?: string;
};
export type Device = { platform?: string | null; os?: string | null; display?: string | null };

export type OriginKind = "web" | "app" | "search" | "ai" | "social" | "campaign" | "referral" | "unknown";

/** Grupos de procedencia, en el orden de los filtros. */
export const ORIGIN_KINDS: [OriginKind, string][] = [
  ["web", "Web (mistiquetarot.com)"],
  ["app", "Directo a la app"],
  ["search", "Buscadores"],
  ["ai", "Asistentes de IA"],
  ["social", "Redes sociales"],
  ["campaign", "Campañas"],
  ["referral", "Otras webs"],
  ["unknown", "Sin datos"],
];

export type Origin = { kind: OriginKind; label: string; detail: string | null };

/** `utm_medium` de los enlaces de la landing (`appUrl` en src/config/site.ts). */
const LANDING_PLACE: Record<string, string> = {
  nav: "menú",
  hero: "portada",
  pricing: "precios",
  final: "final de la portada",
  blog: "blog",
  card_page: "ficha de una carta",
  card_index: "índice de cartas",
  offer: "oferta de bienvenida",
};

const SOCIAL: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  fb: "Facebook",
  tiktok: "TikTok",
  pinterest: "Pinterest",
  youtube: "YouTube",
  twitter: "X",
  x: "X",
  "t.co": "X",
  reddit: "Reddit",
  threads: "Threads",
  whatsapp: "WhatsApp",
  telegram: "Telegram",
  linkedin: "LinkedIn",
};
const SEARCH: Record<string, string> = {
  google: "Google",
  bing: "Bing",
  duckduckgo: "DuckDuckGo",
  yahoo: "Yahoo",
  ecosia: "Ecosia",
  yandex: "Yandex",
  baidu: "Baidu",
  qwant: "Qwant",
  "search.brave": "Brave",
};
const AI: Record<string, string> = {
  chatgpt: "ChatGPT",
  "chat.openai": "ChatGPT",
  openai: "ChatGPT",
  perplexity: "Perplexity",
  "gemini.google": "Gemini",
  "copilot.microsoft": "Copilot",
  "claude.ai": "Claude",
};

/** Nombre conocido de una web o de un `utm_source` («www.google.es» → Google). */
function known(map: Record<string, string>, value: string): string | null {
  const v = value.toLowerCase();
  for (const [k, name] of Object.entries(map)) {
    if (v === k || v.startsWith(`${k}.`) || v.includes(`.${k}.`) || v.endsWith(`.${k}`)) return name;
  }
  return null;
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function originOf(a?: Acquisition | null): Origin {
  if (!a) return { kind: "unknown", label: "Sin datos", detail: null };
  const src = (a.source ?? "").trim();
  const ref = (a.referrer ?? "").toLowerCase().replace(/^www\./, "");
  if (src === "landing") return { kind: "web", label: "Web", detail: a.medium ? LANDING_PLACE[a.medium] ?? a.medium : null };
  if (src === "mistique_pages") return { kind: "web", label: "Guías de la app", detail: a.campaign ?? null };
  if (src) {
    const ai = known(AI, src);
    if (ai) return { kind: "ai", label: ai, detail: a.campaign ?? null };
    const social = known(SOCIAL, src);
    const detail = [a.medium, a.campaign].filter(Boolean).join(" · ") || null;
    if (social) return { kind: a.medium && /paid|cpc|ads?/.test(a.medium) ? "campaign" : "social", label: social, detail };
    const search = known(SEARCH, src);
    if (search) return { kind: a.medium && /cpc|paid|ads?/.test(a.medium) ? "campaign" : "search", label: search, detail };
    return { kind: "campaign", label: cap(src), detail };
  }
  if (ref) {
    if (ref === "mistiquetarot.com" || ref.endsWith(".mistiquetarot.com")) return { kind: "web", label: "Web", detail: "sin utm" };
    const ai = known(AI, ref);
    if (ai) return { kind: "ai", label: ai, detail: null };
    const search = known(SEARCH, ref);
    if (search) return { kind: "search", label: search, detail: null };
    const social = known(SOCIAL, ref);
    if (social) return { kind: "social", label: social, detail: null };
    return { kind: "referral", label: ref, detail: null };
  }
  return { kind: "app", label: "Directo a la app", detail: null };
}

/* ───────── dispositivo ───────── */

const OS: Record<string, string> = { android: "Android", ios: "iPhone", windows: "Windows", macos: "Mac", linux: "Linux", other: "Otro" };
const MOBILE = new Set(["android", "ios"]);

export type DeviceInfo = { label: string; os: string | null; mobile: boolean | null; installed: boolean };

export function deviceOf(d?: Device | null): DeviceInfo | null {
  if (!d || (!d.platform && !d.os)) return null;
  const os = d.os ? OS[d.os] ?? d.os : null;
  const mobile = d.os ? MOBILE.has(d.os) : null;
  if (d.platform === "ios" || d.platform === "android") return { label: `App de ${d.platform === "ios" ? "iPhone" : "Android"}`, os, mobile: true, installed: true };
  if (d.display === "standalone") return { label: "App instalada", os, mobile, installed: true };
  return { label: "Navegador", os, mobile, installed: false };
}

export const deviceText = (d: DeviceInfo | null) => (d ? [d.label, d.os].filter(Boolean).join(" · ") : "Sin datos");

/* ───────── país ───────── */

const regions = new Intl.DisplayNames(["es"], { type: "region" });

export function countryOf(tz?: string | null): { code: string; name: string } | null {
  const code = countryOfZone(tz);
  if (!code) return null;
  let name = code;
  try {
    name = regions.of(code) ?? code;
  } catch {}
  return { code, name };
}

/* ───────── nombres ───────── */

/** Nombre para enseñar: el de su perfil o «Sin nombre · 3f9a2c». */
export const personName = (displayName: string | null | undefined, uid: string) => displayName?.trim() || `Sin nombre · ${uid.slice(0, 6)}`;
