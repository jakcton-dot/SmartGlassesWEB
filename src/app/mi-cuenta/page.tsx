import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { signOut, withAuth } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";
import Logo from "../logo";

export const metadata: Metadata = { title: `Mi cuenta · ${producto.nombre}` };

// Página privada: solo se ve con la sesión iniciada.
export default function MiCuenta() {
  return (
    <main className="fondo-elegante flex min-h-svh flex-col items-center px-6 py-8">
      <header className="flex w-full max-w-3xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
          <Logo tam={32} decorativo />
          <span>
            SmartGlasses <span className="font-normal text-accent">AI</span>
          </span>
        </Link>
        <form
          action={async () => {
            "use server";
            await signOut();
          }}
        >
          <button
            type="submit"
            className="rounded-full border border-border px-5 py-2 text-sm font-medium text-muted transition hover:border-muted hover:text-foreground"
          >
            Cerrar sesión
          </button>
        </form>
      </header>

      <section className="mt-20 w-full max-w-3xl">
        <Suspense fallback={<div className="h-16 w-64 animate-pulse rounded-2xl bg-card/60" />}>
          <Perfil />
        </Suspense>

        <div className="mt-14 rounded-3xl border border-border bg-card/40 p-8 md:p-10">
          <p className="mb-3 text-xl font-medium">👓 Tu espacio de Even</p>
          <p className="leading-relaxed text-muted">
            Ya tienes tu cuenta. Muy pronto aquí vas a armar tu propia vista de gafas (tema, tamaño, posición
            y color del texto), elegir tu voz favorita de Even y dejar ideas para mejorar la app. Todo
            quedará guardado en tu cuenta.
          </p>
          <Link
            href="/#prueba"
            className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 font-medium text-night transition hover:bg-accent-soft"
          >
            Probar el simulador mientras tanto
          </Link>
        </div>

        <div className="mt-6 rounded-3xl border border-border bg-card/40 p-8 md:p-10">
          <p className="mb-3 text-xl font-medium">Mis tareas y gastos</p>
          <p className="leading-relaxed text-muted">
            Los mismos de tu app de Android: si cambias algo aquí, también cambia en la app (y al revés).
            Para conectarla, abre la app, ve a Ajustes → Cuenta y toca «Iniciar sesión con Google».
          </p>
          <Link
            href="/mis-datos"
            className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 font-medium text-night transition hover:bg-accent-soft"
          >
            Ver mis tareas y gastos
          </Link>
        </div>
      </section>

      <footer className="mt-auto pt-16 text-sm text-muted">Hecho en NEXT</footer>
    </main>
  );
}

// Tus datos de la cuenta (se leen en cada visita, por eso van aparte).
async function Perfil() {
  // Primero se marca que esta parte depende de cada visita (tu sesión y la hora de ahora).
  await connection();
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
              className="h-16 w-16 rounded-full border border-white/15"
            />
          ) : (
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-card text-2xl font-medium text-accent">
              {inicial}
            </span>
          )}
          <div>
            <p className="mb-1 text-xs font-medium tracking-[0.22em] text-accent uppercase">Mi cuenta</p>
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {user.firstName ? `¡Hola, ${user.firstName}!` : "¡Hola!"}
            </h1>
            <p className="text-muted">{nombre ? `${nombre} · ${user.email}` : user.email}</p>
          </div>
        </div>
  );
}
