import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";
import { listarGastos, listarTareas } from "@/lib/datos";
import Logo from "../logo";
import Panel from "./panel";

export const metadata: Metadata = { title: `Mis tareas y gastos · ${producto.nombre}` };

// Página privada: tus tareas y gastos, los mismos de la app de Android.
export default function MisDatos() {
  return (
    <main className="fondo-elegante flex min-h-svh flex-col items-center px-6 py-8">
      <header className="flex w-full max-w-4xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
          <Logo tam={32} decorativo />
          <span>
            SmartGlasses <span className="font-normal text-accent">AI</span>
          </span>
        </Link>
        <Link
          href="/mi-cuenta"
          className="rounded-full border border-border px-5 py-2 text-sm font-medium text-muted transition hover:border-muted hover:text-foreground"
        >
          Mi cuenta
        </Link>
      </header>

      <section className="mt-14 w-full max-w-4xl">
        <p className="mb-1 text-xs font-medium tracking-[0.22em] text-accent uppercase">Sincronizado con la app</p>
        <h1 className="mb-8 text-3xl font-semibold tracking-tight md:text-4xl">Mis tareas y gastos</h1>
        <Suspense fallback={<div className="h-64 animate-pulse rounded-3xl bg-card/60" />}>
          <Datos />
        </Suspense>
      </section>

      <footer className="mt-auto pt-16 text-sm text-muted">Hecho en NEXT</footer>
    </main>
  );
}

async function Datos() {
  // Primero se marca que esta parte depende de cada visita (tu sesión y la hora de ahora).
  await connection();
  const { user } = await withAuth({ ensureSignedIn: true });
  const [tareas, gastos] = await Promise.all([listarTareas(user.id), listarGastos(user.id)]);
  return <Panel tareasIniciales={tareas} gastosIniciales={gastos} />;
}
