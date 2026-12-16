import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { signOut, withAuth } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";

export const metadata: Metadata = { title: `Mi cuenta · ${producto.nombre}` };

// Página privada: solo se ve con la sesión iniciada.
export default function MiCuenta() {
  return (
    <main className="fondo-hud flex min-h-svh flex-col items-center px-6 py-10">
      <header className="flex w-full max-w-3xl items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">
          SmartGlasses <span className="brillo text-accent">AI</span>
        </Link>
        <form
          action={async () => {
            "use server";
            await signOut();
          }}
        >
          <button
            type="submit"
            className="rounded-full border border-border px-5 py-2 text-sm font-semibold text-muted transition hover:border-accent hover:text-foreground"
          >
            Cerrar sesión
          </button>
        </form>
      </header>

      <section className="mt-16 w-full max-w-3xl">
        <Suspense fallback={<div className="h-16 w-64 animate-pulse rounded-2xl bg-card" />}>
          <Perfil />
        </Suspense>

        <div className="mt-10 rounded-3xl border border-border bg-card p-8">
          <p className="mb-2 text-xl font-bold">👓 Tu espacio de Even</p>
          <p className="text-muted">
            Ya tienes tu cuenta. Muy pronto aquí vas a armar tu propia vista de gafas (tema, tamaño, posición
            y color del texto), elegir tu voz favorita de Even y dejar ideas para mejorar la app. Todo
            quedará guardado en tu cuenta.
          </p>
          <Link
            href="/#prueba"
            className="mt-6 inline-flex rounded-full bg-accent px-6 py-3 font-semibold text-night transition hover:bg-accent-soft"
          >
            Probar el simulador mientras tanto
          </Link>
        </div>
      </section>

      <footer className="mt-auto pt-16 text-sm text-muted">Hecho en NEXT</footer>
    </main>
  );
}

// Tus datos de la cuenta (se leen en cada visita, por eso van aparte).
async function Perfil() {
  const { user } = await withAuth({ ensureSignedIn: true });
  const nombre = [user.firstName, user.lastName].filter(Boolean).join(" ");
  const inicial = (user.firstName || user.email).charAt(0).toUpperCase();

  return (
        <div className="flex items-center gap-5">
          {user.profilePictureUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.profilePictureUrl}
              alt=""
              referrerPolicy="no-referrer"
              className="h-16 w-16 rounded-full border-2 border-accent/60"
            />
          ) : (
            <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-accent/60 bg-card text-2xl font-bold text-accent">
              {inicial}
            </span>
          )}
          <div>
            <p className="text-sm font-semibold tracking-widest text-accent uppercase">Mi cuenta</p>
            <h1 className="text-3xl font-bold md:text-4xl">
              {user.firstName ? `¡Hola, ${user.firstName}!` : "¡Hola!"}
            </h1>
            <p className="text-muted">{nombre ? `${nombre} · ${user.email}` : user.email}</p>
          </div>
        </div>
  );
}
