"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { crearLlaveApp } from "@/lib/sesion-app";

/** Crea la llave para la app y devuelve el enlace que la abre ya conectada. */
export async function crearConexion(): Promise<{ url?: string; error?: string }> {
  const { user } = await withAuth();
  if (!user) return { error: "Entra con tu cuenta primero." };
  try {
    const nombre = [user.firstName, user.lastName].filter(Boolean).join(" ") || null;
    const token = await crearLlaveApp({ userId: user.id });
    const params = new URLSearchParams({ token, email: user.email ?? "", nombre: nombre ?? "" });
    return { url: `smartglasses://conectado?${params.toString()}` };
  } catch {
    return { error: "No se pudo conectar. Intenta de nuevo." };
  }
}
