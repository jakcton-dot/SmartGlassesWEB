"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import {
  cambiarConversacion,
  guardarGasto,
  guardarTarea,
  limpiarGasto,
  limpiarTarea,
  listarConversaciones,
  listarGastos,
  listarTareas,
  type Conversacion,
  type Gasto,
  type Tarea,
} from "@/lib/datos";
import { estadoCelular } from "@/lib/sesion-app";

// Todo se lee y se escribe desde el servidor, siempre con el id de quien inició sesión.

async function usuario() {
  const { user } = await withAuth();
  if (!user) throw new Error("Entra con tu cuenta.");
  return user.id;
}

export type EstadoApp = { conectado: boolean; ultimo: string | null };

/** Lo último de tu cuenta: tareas, gastos, conversaciones guardadas y si tu celular está conectado. */
export async function misDatos(): Promise<{
  tareas: Tarea[];
  gastos: Gasto[];
  conversaciones: Conversacion[];
  app: EstadoApp;
}> {
  const id = await usuario();
  const [tareas, gastos, conversaciones, app] = await Promise.all([
    listarTareas(id),
    listarGastos(id),
    listarConversaciones(id),
    estadoCelular(id),
  ]);
  return { tareas, gastos, conversaciones, app };
}

/** Cambia el nombre de una conversación guardada (también cambia en la app). */
export async function renombrarConversacionWeb(id: string, titulo: string): Promise<{ conversacion?: Conversacion; error?: string }> {
  const nombre = titulo.trim().slice(0, 120);
  if (!nombre) return { error: "Escribe un nombre." };
  try {
    return { conversacion: await cambiarConversacion(await usuario(), String(id), { titulo: nombre }) };
  } catch {
    return { error: "No se pudo guardar. Intenta de nuevo." };
  }
}

/** Borra una conversación guardada (también se borra de la app). */
export async function borrarConversacionWeb(id: string): Promise<{ ok?: true; error?: string }> {
  try {
    await cambiarConversacion(await usuario(), String(id), { borrada: true });
    return { ok: true };
  } catch {
    return { error: "No se pudo borrar. Intenta de nuevo." };
  }
}

export async function guardarTareaWeb(t: Partial<Tarea> & { id: string }): Promise<{ tarea?: Tarea; error?: string }> {
  try {
    const userId = await usuario();
    const limpia = limpiarTarea({ ...t, actualizada: Date.now() });
    if (!limpia) return { error: "Datos inválidos." };
    if (!limpia.borrada && !limpia.titulo.trim()) return { error: "Escribe el nombre de la tarea." };
    if (limpia.hecha && !limpia.hecha_en) limpia.hecha_en = new Date().toISOString();
    if (!limpia.hecha) limpia.hecha_en = null;
    const { actualizada: _a, creada, ...resto } = limpia;
    void _a;
    return { tarea: await guardarTarea(userId, { ...resto, creada }) };
  } catch {
    return { error: "No se pudo guardar. Intenta de nuevo." };
  }
}

export async function guardarGastoWeb(g: Partial<Gasto> & { id: string }): Promise<{ gasto?: Gasto; error?: string }> {
  try {
    const userId = await usuario();
    const limpio = limpiarGasto({ ...g, actualizada: Date.now() });
    if (!limpio) return { error: "Revisa el monto." };
    if (limpio.ingreso) limpio.categoria = "Ingreso";
    const { actualizada: _a, creada, ...resto } = limpio;
    void _a;
    return { gasto: await guardarGasto(userId, { ...resto, creada }) };
  } catch {
    return { error: "No se pudo guardar. Intenta de nuevo." };
  }
}
