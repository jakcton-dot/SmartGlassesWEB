import { borrarLlaveApp } from "@/lib/sesion-app";

// La app cierra sesión: se borra la llave de ese celular.
export async function POST(req: Request) {
  await borrarLlaveApp(req);
  return Response.json({ ok: true });
}
