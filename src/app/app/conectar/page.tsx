import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";
import Logo from "../../logo";
import Conectar from "./conectar";

export const metadata: Metadata = { title: `Conectar la app · ${producto.nombre}` };

// La app de Android abre esta página para iniciar sesión con Google (WorkOS)
// y luego vuelve a la app ya conectada a tu cuenta.
export default function ConectarApp() {
  return (
    <main className="fondo-elegante flex min-h-svh flex-col items-center px-6 py-8">
      <header className="flex w-full max-w-xl items-center">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
          <Logo tam={32} decorativo />
          <span>
            SmartGlasses <span className="font-normal text-accent">AI</span>
          </span>
        </Link>
      </header>
      <section className="mt-16 w-full max-w-xl rounded-3xl border border-border bg-card/40 p-8 md:p-10">
        <p className="mb-2 text-xs font-medium tracking-[0.22em] text-accent uppercase">App de Android</p>
        <h1 className="mb-6 text-3xl font-semibold tracking-tight">Conecta tu app</h1>
        <Suspense fallback={<div className="h-24 animate-pulse rounded-2xl bg-card/60" />}>
          <ConCuenta />
        </Suspense>
      </section>
    </main>
  );
}

async function ConCuenta() {
  // Primero se marca que esta parte depende de cada visita (tu sesión y la hora de ahora).
  await connection();
  const { user } = await withAuth({ ensureSignedIn: true });
  return <Conectar email={user.email} />;
}
