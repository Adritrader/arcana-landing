import { CARDS } from "@/content/cards";
import { fmtMoney, label } from "./metrics/types";

/**
 * Los eventos de la app (`AnalyticsEvents` en src/services/analytics.ts del repo de la app) en frases:
 * «Sacó su carta del día: La Estrella (invertida) · racha de 3 días».
 *
 * `kind` agrupa para los filtros; `tech` son los de detalle (pantallas, pasos de la bienvenida), que
 * solo se ven al pedir «Todo».
 */
export type Kind = "money" | "card" | "reading" | "visit" | "signup" | "other" | "tech";

export const KINDS: [Exclude<Kind, "tech">, string][] = [
  ["money", "Compras y Mistique+"],
  ["card", "Carta del día"],
  ["reading", "Tiradas"],
  ["visit", "Conexiones"],
  ["signup", "Altas"],
  ["other", "Otros"],
];

export type Described = { kind: Kind; text: string };

type Props = Record<string, unknown>;

export const cardName = (id: unknown) => (typeof id === "string" ? CARDS.find((c) => c.id === id)?.text.es.name ?? id : "una carta");
const spread = (id: unknown) => (typeof id === "string" ? label("spread", id) : "una tirada");
const topic = (id: unknown) => (typeof id === "string" && id ? label("topic", id).toLowerCase() : null);

const METHOD: Record<string, string> = {
  "google.com": "Google",
  google: "Google",
  "apple.com": "Apple",
  apple: "Apple",
  password: "email y contraseña",
  anonymous: "invitado",
  unknown: "",
};
const method = (m: unknown) => (typeof m === "string" && METHOD[m] !== undefined ? METHOD[m] : typeof m === "string" ? m : "");

const DECKS: Record<string, string> = {
  celeste: "Celeste",
  clasico: "Clásica",
  "rws-1909": "Rider-Waite-Smith (1909)",
  "marsella-1701": "Tarot de Marsella (1701)",
  "piamontes-1865": "Tarot piamontés (1865)",
  "parisino-1600": "Tarot parisino (c. 1600)",
};
const MOODS: Record<string, string> = { serene: "calma", restless: "inquietud", grateful: "gratitud", tired: "cansancio", hopeful: "ilusión", confused: "confusión" };

/** «mistique_plus_yearly» → «anual». */
function plan(product: unknown): string {
  const p = String(product ?? "");
  if (/year|annual|anual/.test(p)) return "anual";
  if (/month|mensual/.test(p)) return "mensual";
  return p;
}

function price(p: Props): string | null {
  const v = typeof p.value === "number" ? p.value : null;
  const c = typeof p.currency === "string" ? p.currency : "eur";
  return v != null ? fmtMoney(Math.round(v * 100), c) : null;
}

const join = (...parts: (string | null | false | undefined)[]) => parts.filter(Boolean).join(" · ");
const list = (csv: unknown, kind: string) =>
  typeof csv === "string" && csv && csv !== "skip"
    ? csv
        .split(",")
        .map((x) => label(kind, x.trim()).toLowerCase())
        .join(", ")
    : null;
const answer = (v: unknown, kind: string) => (typeof v === "string" && v && v !== "skip" ? label(kind, v).toLowerCase() : null);

export function describe(name: string, props?: Props | null): Described {
  const p = props ?? {};
  switch (name) {
    case "app_open":
      return { kind: "visit", text: p.demo ? "Abrió la app (modo demo)" : "Abrió la app" };
    case "login":
      return { kind: "visit", text: join("Entró en su cuenta", method(p.method) && `con ${method(p.method)}`) };
    case "reminder_open":
      return { kind: "visit", text: "Abrió la app desde el recordatorio diario" };
    case "sign_up":
      return { kind: "signup", text: method(p.method) ? `Creó su cuenta con ${method(p.method)}` : "Creó su cuenta" };
    case "onboarding_complete":
      return {
        kind: "signup",
        text: join(
          "Terminó la bienvenida",
          list(p.intents, "intents") && `busca: ${list(p.intents, "intents")}`,
          answer(p.experience, "experience"),
          typeof p.heard_from === "string" && p.heard_from !== "skip" && `cómo nos conoció: ${label("heardFrom", p.heard_from)}`,
          p.birth === true && "puso su fecha de nacimiento",
        ),
      };
    case "onboarding_step":
      return { kind: "tech", text: `Bienvenida: paso «${String(p.step ?? "")}»` };
    case "onboarding_skip":
      return { kind: "tech", text: `Bienvenida: se saltó «${String(p.step ?? "")}»` };
    case "guide_open":
      return { kind: "other", text: "Abrió la guía para empezar con el tarot" };
    case "daily_reveal":
      return {
        kind: "card",
        text: join(
          `Sacó su carta del día: ${cardName(p.card_id)}${p.reversed ? " (invertida)" : ""}`,
          typeof p.streak === "number" && p.streak > 1 && `racha de ${p.streak} días`,
          p.preview === true && "la que vio antes de crear la cuenta",
        ),
      };
    case "daily_preview_reveal":
      return { kind: "card", text: `Descubrió la carta del día sin cuenta: ${cardName(p.card_id)}${p.reversed ? " (invertida)" : ""}` };
    case "reading_start":
      return { kind: "tech", text: join(`Empezó la tirada ${spread(p.spread)}`, topic(p.topic) && `sobre ${topic(p.topic)}`) };
    case "reading_complete":
      return { kind: "reading", text: `Hizo la tirada ${spread(p.spread)}${typeof p.cards === "number" ? ` (${p.cards} cartas)` : ""}` };
    case "card_view":
      return { kind: "tech", text: `Miró ${cardName(p.card_id)}` };
    case "card_share":
      return { kind: "other", text: `Compartió ${cardName(p.card_id)}${p.as_image ? " como imagen" : ""}` };
    case "journal_save":
      return { kind: "other", text: join("Escribió en su diario", typeof p.mood === "string" && `se siente: ${MOODS[p.mood] ?? p.mood}`, p.has_card === true && "con su carta") };
    case "paywall_view":
      return { kind: "money", text: join("Vio Mistique+", typeof p.reason === "string" && label("reason", p.reason).toLowerCase()) };
    case "purchase_start":
      return { kind: "money", text: join(`Fue a pagar Mistique+ ${plan(p.product)}`, price(p), p.trial === true && "con prueba gratis") };
    case "purchase_success":
      return { kind: "money", text: join(`Se suscribió a Mistique+ ${plan(p.product)}`, price(p), p.trial === true && "empieza con la prueba gratis") };
    case "purchase_cancel":
      return { kind: "money", text: `Volvió del pago sin pagar (${plan(p.product)})` };
    case "deck_select":
      return { kind: "other", text: `Eligió la baraja ${typeof p.deck === "string" ? DECKS[p.deck] ?? p.deck : ""}` };
    case "language_change":
      return { kind: "other", text: `Cambió el idioma de ${String(p.from ?? "?")} a ${String(p.to ?? "?")}` };
    case "settings_change":
      return { kind: "tech", text: `Cambió un ajuste: ${String(p.key ?? "")} = ${String(p.value ?? "")}` };
    case "reminder_enable":
      return { kind: "other", text: `Activó el recordatorio diario${typeof p.hour === "number" ? ` a las ${p.hour}:00` : ""}` };
    case "reminder_disable":
      return { kind: "other", text: "Quitó el recordatorio diario" };
    case "reminder_denied":
      return { kind: "other", text: "Tiene bloqueadas las notificaciones" };
    case "reminder_nudge_dismiss":
      return { kind: "tech", text: "Dijo «ahora no» al recordatorio" };
    case "pwa_install":
      return { kind: "other", text: "Instaló la app en su dispositivo" };
    case "birth_set":
      return { kind: "other", text: "Añadió su fecha de nacimiento" };
    case "birth_remove":
      return { kind: "other", text: "Quitó su fecha de nacimiento" };
    case "screen_view":
      return { kind: "tech", text: `Pantalla ${String(p.screen ?? "")}` };
    default: {
      const extra = Object.entries(p)
        .filter(([, v]) => v !== null && v !== undefined && v !== "")
        .map(([k, v]) => `${k}: ${String(v)}`)
        .join(", ");
      return { kind: "tech", text: extra ? `${name} (${extra})` : name };
    }
  }
}
