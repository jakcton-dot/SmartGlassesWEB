import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { supabase } from "@/lib/supabase";

// Conexión de la app de Android con tu cuenta.
// Cuando entras desde la app, la web crea una "llave" larga y al azar para ese celular.
// En la base de datos se guarda solo su huella (hash): si alguien viera la tabla,
// no podría usar la llave.

const huella = (token: string) => createHash("sha256").update(token).digest("hex");

export type UsuarioApp = { userId: string };

/** Crea una llave nueva para un celular y la devuelve (es la única vez que se ve completa). */
export async function crearLlaveApp(u: UsuarioApp): Promise<string> {
  const db = supabase();
  if (!db) throw new Error("Sin conexión a los datos");
  const token = randomBytes(32).toString("base64url");
  // Solo se guarda la huella y de quién es: ni correo ni nombre (no hacen falta).
  const { error } = await db.from("app_sesiones").insert({ token_hash: huella(token), user_id: u.userId });
  if (error) throw new Error(error.message);
  return token;
}

/** Lee la llave que manda la app ("Authorization: Bearer …") y dice de quién es. */
export async function usuarioDeLaApp(req: Request): Promise<UsuarioApp | null> {
  const auth = req.headers.get("authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (token.length < 30 || token.length > 100) return null;
  const db = supabase();
  if (!db) return null;
  const { data } = await db
    .from("app_sesiones")
    .select("user_id")
    .eq("token_hash", huella(token))
    .maybeSingle();
  if (!data) return null;
  // Se anota el último uso (sin esperar). El .then() hace que de verdad se envíe.
  db.from("app_sesiones")
    .update({ ultimo_uso: new Date().toISOString() })
    .eq("token_hash", huella(token))
    .then(
      () => {},
      () => {},
    );
  return { userId: data.user_id };
}

/** Desconecta ese celular (borra su llave). */
export async function borrarLlaveApp(req: Request): Promise<void> {
  const auth = req.headers.get("authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  const db = supabase();
  if (!db || !token) return;
  await db.from("app_sesiones").delete().eq("token_hash", huella(token));
}

/** ¿Tienes la app conectada? Y cuándo se sincronizó por última vez (de todos tus celulares). */
export async function estadoCelular(userId: string): Promise<{ conectado: boolean; ultimo: string | null }> {
  const db = supabase();
  if (!db) return { conectado: false, ultimo: null };
  const { data } = await db
    .from("app_sesiones")
    .select("ultimo_uso")
    .eq("user_id", userId)
    .order("ultimo_uso", { ascending: false })
    .limit(1);
  const fila = data?.[0] as { ultimo_uso: string } | undefined;
  return { conectado: Boolean(fila), ultimo: fila?.ultimo_uso ?? null };
}
