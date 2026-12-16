import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Conexión a Supabase SOLO desde el servidor, con la clave secreta.
// La clave vive en .env.local y en Vercel (nunca en el código ni en el navegador).
let cliente: SupabaseClient | null = null;

export function supabase(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const clave = process.env.SUPABASE_SECRET_KEY;
  if (!url || !clave) return null; // Sin claves: la página sigue funcionando como demo.
  cliente ??= createClient(url, clave, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return cliente;
}
