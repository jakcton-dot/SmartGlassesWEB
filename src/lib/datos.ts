import "server-only";
import { supabase } from "@/lib/supabase";

// Tareas y gastos de cada persona. Los usan la página web y la app de Android,
// así que lo que cambias en un lado aparece en el otro.
// Siempre se filtra por user_id: cada quien ve y cambia solo lo suyo.

export type Tarea = {
  id: string;
  titulo: string;
  notas: string;
  fecha: string | null; // AAAA-MM-DD
  hecha: boolean;
  hecha_en: string | null;
  creada: string;
  actualizada: string;
  borrada: boolean;
};

export type Gasto = {
  id: string;
  monto: number;
  lugar: string;
  categoria: string;
  nota: string;
  fecha: string; // AAAA-MM-DD
  ingreso: boolean;
  creada: string;
  actualizada: string;
  borrada: boolean;
};

/** Una conversación con Even que guardaste a propósito en la app. */
export type Mensaje = { de_usuario: boolean; texto: string };
export type Origen = "voz" | "app" | "gafas";
export type Conversacion = {
  id: string;
  titulo: string;
  guardada_en: string;
  origen: Origen;
  mensajes: Mensaje[];
  actualizada: string;
  borrada: boolean;
};

const COLS_CONVERSACION = "id, titulo, guardada_en, origen, mensajes, actualizada, borrada";
const MAX_MENSAJES = 500;
const MAX_TEXTO_MENSAJE = 8000;

const COLS_TAREA = "id, titulo, notas, fecha, hecha, hecha_en, creada, actualizada, borrada";
const COLS_GASTO = "id, monto, lugar, categoria, nota, fecha, ingreso, creada, actualizada, borrada";

export const MAX_TITULO = 300;
export const MAX_NOTAS = 5000;

const esFecha = (v: unknown): v is string => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);
const texto = (v: unknown, max: number) => String(v ?? "").slice(0, max);
const momento = (v: unknown): string | null => {
  if (v === null || v === undefined || v === "") return null;
  const d = typeof v === "number" ? new Date(v) : new Date(String(v));
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
};
const idValido = (v: unknown): v is string => typeof v === "string" && v.length >= 8 && v.length <= 64;

/** Todas tus tareas (también las borradas, para que la app se entere). */
export async function listarTareas(userId: string, conBorradas = false): Promise<Tarea[]> {
  const db = supabase();
  if (!db) return [];
  let q = db.from("tareas").select(COLS_TAREA).eq("user_id", userId);
  if (!conBorradas) q = q.eq("borrada", false);
  const { data } = await q.order("creada", { ascending: false }).limit(2000);
  return (data ?? []) as Tarea[];
}

export async function listarGastos(userId: string, conBorrados = false): Promise<Gasto[]> {
  const db = supabase();
  if (!db) return [];
  let q = db.from("gastos").select(COLS_GASTO).eq("user_id", userId);
  if (!conBorrados) q = q.eq("borrada", false);
  const { data } = await q.order("fecha", { ascending: false }).order("creada", { ascending: false }).limit(5000);
  return (data ?? []) as Gasto[];
}

/** Tus conversaciones guardadas, las más recientes primero. */
export async function listarConversaciones(userId: string, conBorradas = false): Promise<Conversacion[]> {
  const db = supabase();
  if (!db) return [];
  let q = db.from("conversaciones").select(COLS_CONVERSACION).eq("user_id", userId);
  if (!conBorradas) q = q.eq("borrada", false);
  const { data } = await q.order("guardada_en", { ascending: false }).limit(500);
  return (data ?? []) as Conversacion[];
}

export function limpiarConversacion(c: Record<string, unknown>): Conversacion | null {
  if (!idValido(c.id)) return null;
  const actualizada = momento(c.actualizada) ?? new Date().toISOString();
  const mensajes = (Array.isArray(c.mensajes) ? c.mensajes.slice(0, MAX_MENSAJES) : [])
    .filter((m): m is Record<string, unknown> => typeof m === "object" && m !== null)
    .map((m) => ({ de_usuario: Boolean(m.de_usuario), texto: texto(m.texto, MAX_TEXTO_MENSAJE) }));
  const origen = (["voz", "app", "gafas"] as const).find((o) => o === c.origen) ?? "app";
  return {
    id: c.id,
    titulo: texto(c.titulo, 120),
    guardada_en: momento(c.guardada_en) ?? actualizada,
    origen,
    mensajes,
    actualizada,
    borrada: Boolean(c.borrada),
  };
}

/** Limpia una tarea que llega de afuera (app o web). Devuelve null si no sirve. */
export function limpiarTarea(t: Record<string, unknown>): Tarea | null {
  if (!idValido(t.id)) return null;
  const actualizada = momento(t.actualizada) ?? new Date().toISOString();
  return {
    id: t.id,
    titulo: texto(t.titulo, MAX_TITULO),
    notas: texto(t.notas, MAX_NOTAS),
    fecha: esFecha(t.fecha) ? t.fecha : null,
    hecha: Boolean(t.hecha),
    hecha_en: momento(t.hecha_en),
    creada: momento(t.creada) ?? actualizada,
    actualizada,
    borrada: Boolean(t.borrada),
  };
}

export function limpiarGasto(g: Record<string, unknown>): Gasto | null {
  if (!idValido(g.id)) return null;
  const monto = Math.round(Number(g.monto));
  if (!Number.isFinite(monto) || monto < 0 || monto >= 100_000_000_000) return null;
  const actualizada = momento(g.actualizada) ?? new Date().toISOString();
  return {
    id: g.id,
    monto,
    lugar: texto(g.lugar, 120),
    categoria: texto(g.categoria, 40) || "Otros",
    nota: texto(g.nota, 500),
    fecha: esFecha(g.fecha) ? g.fecha : new Date().toISOString().slice(0, 10),
    ingreso: Boolean(g.ingreso),
    creada: momento(g.creada) ?? actualizada,
    actualizada,
    borrada: Boolean(g.borrada),
  };
}

/**
 * Junta lo que llega con lo que ya hay: gana la versión que se cambió más recientemente.
 * Devuelve cuántas filas se guardaron.
 */
async function juntar<T extends { id: string; actualizada: string }>(
  tabla: "tareas" | "gastos" | "conversaciones",
  userId: string,
  llegan: T[],
): Promise<number> {
  const db = supabase();
  if (!db || llegan.length === 0) return 0;
  const { data } = await db.from(tabla).select("id, actualizada").eq("user_id", userId);
  const ya = new Map((data ?? []).map((r: { id: string; actualizada: string }) => [r.id, Date.parse(r.actualizada)]));
  const ganan = llegan.filter((x) => {
    const antes = ya.get(x.id);
    return antes === undefined || Date.parse(x.actualizada) > antes;
  });
  if (ganan.length === 0) return 0;
  const { error } = await db.from(tabla).upsert(
    ganan.map((x) => ({ ...x, user_id: userId })),
    { onConflict: "user_id,id" },
  );
  if (error) throw new Error(error.message);
  return ganan.length;
}

export async function juntarTareas(userId: string, llegan: Tarea[]) {
  return juntar("tareas", userId, llegan);
}

export async function juntarGastos(userId: string, llegan: Gasto[]) {
  return juntar("gastos", userId, llegan);
}

export async function juntarConversaciones(userId: string, llegan: Conversacion[]) {
  // Si ya está borrada en la web, no se vuelven a guardar sus mensajes.
  return juntar(
    "conversaciones",
    userId,
    llegan.map((c) => (c.borrada ? { ...c, mensajes: [] } : c)),
  );
}

/** Cambia el nombre o borra una conversación desde la web. Devuelve la versión guardada. */
export async function cambiarConversacion(userId: string, id: string, cambio: { titulo?: string; borrada?: true }) {
  const db = supabase();
  if (!db) throw new Error("Sin conexión a los datos");
  const fila: Record<string, unknown> = { actualizada: new Date().toISOString() };
  if (cambio.titulo !== undefined) fila.titulo = texto(cambio.titulo, 120);
  if (cambio.borrada) {
    fila.borrada = true;
    fila.mensajes = []; // al borrarla, los mensajes no se quedan guardados
  }
  const { data, error } = await db
    .from("conversaciones")
    .update(fila)
    .eq("user_id", userId)
    .eq("id", id)
    .select(COLS_CONVERSACION)
    .single();
  if (error || !data) throw new Error(error?.message ?? "No se pudo guardar");
  return data as Conversacion;
}

/** Guarda una sola tarea (desde la web), marcando la hora del cambio. */
export async function guardarTarea(userId: string, t: Omit<Tarea, "actualizada" | "creada"> & { creada?: string }) {
  const db = supabase();
  if (!db) throw new Error("Sin conexión a los datos");
  const ahora = new Date().toISOString();
  const fila = { ...t, creada: t.creada ?? ahora, actualizada: ahora, user_id: userId };
  const { data, error } = await db.from("tareas").upsert(fila, { onConflict: "user_id,id" }).select(COLS_TAREA).single();
  if (error || !data) throw new Error(error?.message ?? "No se pudo guardar");
  return data as Tarea;
}

export async function guardarGasto(userId: string, g: Omit<Gasto, "actualizada" | "creada"> & { creada?: string }) {
  const db = supabase();
  if (!db) throw new Error("Sin conexión a los datos");
  const ahora = new Date().toISOString();
  const fila = { ...g, creada: g.creada ?? ahora, actualizada: ahora, user_id: userId };
  const { data, error } = await db.from("gastos").upsert(fila, { onConflict: "user_id,id" }).select(COLS_GASTO).single();
  if (error || !data) throw new Error(error?.message ?? "No se pudo guardar");
  return data as Gasto;
}
