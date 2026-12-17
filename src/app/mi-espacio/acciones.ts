"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import {
  guardarGasto,
  guardarTarea,
  limpiarGasto,
  limpiarTarea,
  listarGastos,
  listarTareas,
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

/** Lo último de tu cuenta: tareas, gastos y si tu celular está conectado. */
export async function misDatos(): Promise<{ tareas: Tarea[]; gastos: Gasto[]; app: EstadoApp }> {
  const id = await usuario();
  const [tareas, gastos, app] = await Promise.all([listarTareas(id), listarGastos(id), estadoCelular(id)]);
  return { tareas, gastos, app };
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
