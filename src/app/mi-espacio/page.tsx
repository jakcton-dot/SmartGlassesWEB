import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";
import { listarConversaciones, listarGastos, listarTareas } from "@/lib/datos";
import { estadoCelular } from "@/lib/sesion-app";
import { leerAjustes } from "../simulador/acciones";
import Espacio from "./espacio";

export const metadata: Metadata = { title: `Mi espacio · ${producto.nombre}` };

// Página privada: tus tareas, gastos, conversaciones guardadas, ajustes e ideas, los mismos de la app de Android.
export default function MiEspacio() {
  return (
    <main>
      <Suspense fallback={<div className="min-h-svh animate-pulse bg-background" />}>
        <Datos />
      </Suspense>
    </main>
  );
}

async function Datos() {
  // Primero se marca que esta parte depende de cada visita (tu sesión y la hora de ahora).
  await connection();
  const { user } = await withAuth({ ensureSignedIn: true });
  const [tareas, gastos, conversaciones, ajustes, app] = await Promise.all([
    listarTareas(user.id),
    listarGastos(user.id),
    listarConversaciones(user.id),
    leerAjustes(),
    estadoCelular(user.id),
  ]);
  return (
    <Espacio
      nombre={user.firstName}
      tareasIniciales={tareas}
      gastosIniciales={gastos}
      conversacionesIniciales={conversaciones}
      ajustesGuardados={ajustes}
      appInicial={app}
    />
  );
}
