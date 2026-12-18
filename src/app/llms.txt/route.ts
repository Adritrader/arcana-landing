import { llmsIndex } from "@/lib/llms";

/** `/llms.txt`: resumen de la web para asistentes y agentes de IA (ver `src/lib/llms.ts`). Se genera en el build. */
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsIndex(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
