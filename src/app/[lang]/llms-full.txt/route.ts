import { isLocale, locales } from "@/i18n/config";
import { llmsFull } from "@/lib/llms";

/** `/<idioma>/llms-full.txt`: los 78 significados (y el blog, donde lo hay) en Markdown (ver `src/lib/llms.ts`). */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function GET(_: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return new Response("Not found", { status: 404 });
  return new Response(llmsFull(lang), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
