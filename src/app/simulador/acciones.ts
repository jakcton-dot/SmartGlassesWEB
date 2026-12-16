"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { supabase } from "@/lib/supabase";
import {
  ajustesIniciales,
  coloresApp,
  coloresGafas,
  encabezados,
  posGafas,
  tamGafas,
  temas,
  voces,
  type Ajustes,
} from "./datos";

// Lo que se guarda en Supabase: los ajustes de la persona que inició sesión.
// Siempre se filtra por su id de WorkOS, así cada quien ve solo lo suyo.

type Fila = {
  tema: string;
  color: string;
  encabezado: string;
  gafas_color: string;
  gafas_tam: string;
  gafas_pos: string;
  voz_y_texto: boolean;
  voz_favorita: string;
};

const COLUMNAS = "tema, color, encabezado, gafas_color, gafas_tam, gafas_pos, voz_y_texto, voz_favorita";

// Solo acepta valores de la lista; si llega otra cosa, usa el de siempre.
function valido<T extends string>(valor: unknown, lista: { id: T }[], porDefecto: T): T {
  return lista.some((o) => o.id === valor) ? (valor as T) : porDefecto;
}

function limpiar(a: Partial<Ajustes>): Ajustes {
  const d = ajustesIniciales;
  return {
    tema: valido(a.tema, temas, d.tema),
    color: valido(a.color, coloresApp, d.color),
    encabezado: valido(a.encabezado, encabezados, d.encabezado),
    gafasColor: valido(a.gafasColor, coloresGafas, d.gafasColor),
    gafasTam: valido(a.gafasTam, tamGafas, d.gafasTam),
    gafasPos: valido(a.gafasPos, posGafas, d.gafasPos),
    voz: typeof a.voz === "boolean" ? a.voz : d.voz,
    vozFavorita: valido(a.vozFavorita, voces, d.vozFavorita),
  };
}

/** Trae tus ajustes guardados. null si no has entrado o aún no guardas nada. */
export async function leerAjustes(): Promise<Ajustes | null> {
  const { user } = await withAuth();
  const db = supabase();
  if (!user || !db) return null;

  const { data, error } = await db.from("ajustes").select(COLUMNAS).eq("user_id", user.id).maybeSingle<Fila>();
  if (error || !data) return null;
  return limpiar({
    tema: data.tema as Ajustes["tema"],
    color: data.color as Ajustes["color"],
    encabezado: data.encabezado as Ajustes["encabezado"],
    gafasColor: data.gafas_color as Ajustes["gafasColor"],
    gafasTam: data.gafas_tam as Ajustes["gafasTam"],
    gafasPos: data.gafas_pos as Ajustes["gafasPos"],
    voz: data.voz_y_texto,
    vozFavorita: data.voz_favorita as Ajustes["vozFavorita"],
  });
}

/** Guarda tus ajustes. Devuelve true si quedaron guardados en tu cuenta. */
export async function guardarAjustes(nuevos: Ajustes): Promise<boolean> {
  const { user } = await withAuth();
  const db = supabase();
  if (!user || !db) return false;

  const a = limpiar(nuevos);
  const { error } = await db.from("ajustes").upsert({
    user_id: user.id,
    tema: a.tema,
    color: a.color,
    encabezado: a.encabezado,
    gafas_color: a.gafasColor,
    gafas_tam: a.gafasTam,
    gafas_pos: a.gafasPos,
    voz_y_texto: a.voz,
    voz_favorita: a.vozFavorita,
    actualizado: new Date().toISOString(),
  });
  return !error;
}
