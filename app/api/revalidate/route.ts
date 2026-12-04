// La planilla llama acá cada vez que alguien la edita (Apps Script con un activador "Al editar").
// Vence la caché de la planilla al instante: la próxima visita lee los datos nuevos.
import type { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { TAG_PLANILLA } from "@/lib/planilla";

export async function POST(request: NextRequest) {
  const secreto = process.env.REVALIDATE_SECRET;
  if (!secreto || request.nextUrl.searchParams.get("secret") !== secreto) {
    return Response.json({ ok: false }, { status: 401 });
  }

  // { expire: 0 }: nunca se sirve la versión vieja; la próxima visita espera la lectura nueva (1-2 s).
  revalidateTag(TAG_PLANILLA, { expire: 0 });
  return Response.json({ ok: true, ahora: Date.now() });
}
