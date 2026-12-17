import { usuarioDeLaApp } from "@/lib/sesion-app";
import {
  juntarConversaciones,
  juntarGastos,
  juntarTareas,
  limpiarConversacion,
  limpiarGasto,
  limpiarTarea,
  listarConversaciones,
  listarGastos,
  listarTareas,
  type Conversacion,
  type Gasto,
  type Tarea,
} from "@/lib/datos";

// La app de Android manda aquí sus tareas, gastos y conversaciones guardadas; la web los junta con lo que ya hay
// (gana el cambio más reciente) y le devuelve todo, para que la app quede igual que la web.
export async function POST(req: Request) {
  const usuario = await usuarioDeLaApp(req);
  if (!usuario) return Response.json({ error: "Sesión vencida. Vuelve a iniciar sesión en la app." }, { status: 401 });

  let cuerpo: { tareas?: unknown[]; gastos?: unknown[]; conversaciones?: unknown[] };
  try {
    cuerpo = await req.json();
  } catch {
    return Response.json({ error: "Datos inválidos" }, { status: 400 });
  }

  const tareas = (Array.isArray(cuerpo.tareas) ? cuerpo.tareas.slice(0, 2000) : [])
    .map((t) => limpiarTarea(t as Record<string, unknown>))
    .filter((t): t is Tarea => t !== null);
  const gastos = (Array.isArray(cuerpo.gastos) ? cuerpo.gastos.slice(0, 5000) : [])
    .map((g) => limpiarGasto(g as Record<string, unknown>))
    .filter((g): g is Gasto => g !== null);

  // Las apps viejas no mandan conversaciones: en ese caso no se tocan ni se devuelven.
  const traeConversaciones = Array.isArray(cuerpo.conversaciones);
  const conversaciones = (traeConversaciones ? (cuerpo.conversaciones as unknown[]).slice(0, 500) : [])
    .map((c) => limpiarConversacion(c as Record<string, unknown>))
    .filter((c): c is Conversacion => c !== null);

  try {
    await juntarTareas(usuario.userId, tareas);
    await juntarGastos(usuario.userId, gastos);
    if (traeConversaciones) await juntarConversaciones(usuario.userId, conversaciones);
    const [todasTareas, todosGastos, todasConversaciones] = await Promise.all([
      listarTareas(usuario.userId, true),
      listarGastos(usuario.userId, true),
      traeConversaciones ? listarConversaciones(usuario.userId, true) : Promise.resolve(undefined),
    ]);
    return Response.json({
      cuenta: {}, // La app ya conoce tu correo y nombre desde que se conectó.
      tareas: todasTareas,
      gastos: todosGastos,
      ...(todasConversaciones ? { conversaciones: todasConversaciones } : {}),
      ahora: new Date().toISOString(),
    });
  } catch {
    return Response.json({ error: "No se pudo sincronizar. Intenta de nuevo." }, { status: 500 });
  }
}
