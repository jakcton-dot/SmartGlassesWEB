"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { supabase } from "@/lib/supabase";
import { MAX_LETRAS, tiposIdea, type Idea, type TipoIdea } from "./tipos";

// Buzón de ideas: se lee y se escribe solo desde el servidor,
// y siempre con el id de quien inició sesión (cada quien ve solo sus ideas).

/** Tus ideas enviadas, de la más nueva a la más vieja. */
export async function misIdeas(): Promise<Idea[]> {
  const { user } = await withAuth();
  const db = supabase();
  if (!user || !db) return [];
  const { data, error } = await db
    .from("ideas")
    .select("id, tipo, texto, creada")
    .eq("user_id", user.id)
    .order("creada", { ascending: false })
    .limit(20);
  if (error || !data) return [];
  return data as Idea[];
}

/** Envía una idea. Devuelve la idea guardada, o un mensaje si algo falla. */
export async function enviarIdea(tipo: TipoIdea, texto: string): Promise<{ idea?: Idea; error?: string }> {
  const { user } = await withAuth();
  if (!user) return { error: "Entra con tu cuenta para enviar ideas." };
  const db = supabase();
  if (!db) return { error: "El buzón no está disponible ahora." };

  const limpio = String(texto ?? "").trim();
  if (limpio.length < 3) return { error: "Escribe un poquito más." };
  if (limpio.length > MAX_LETRAS) return { error: `Máximo ${MAX_LETRAS} letras.` };
  const tipoOk = tiposIdea.some((t) => t.id === tipo) ? tipo : "funcion";

  const { data, error } = await db
    .from("ideas")
    .insert({ user_id: user.id, tipo: tipoOk, texto: limpio })
    .select("id, tipo, texto, creada")
    .single();
  if (error || !data) return { error: "No se pudo enviar. Intenta de nuevo." };
  return { idea: data as Idea };
}
