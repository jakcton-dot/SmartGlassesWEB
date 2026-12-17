"use client";

import { useAuth } from "@workos-inc/authkit-nextjs/components";

// Botón de arriba: "Entrar" si no has iniciado sesión, o "Mi espacio" si ya entraste.
export default function BotonCuenta() {
  const { user, loading } = useAuth();
  const clase =
    "rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground transition hover:border-muted";

  if (loading) return <span className="h-9 w-24 rounded-full bg-card" aria-hidden />;
  if (user)
    return (
      <a href="/mi-espacio" className={clase}>
        Mi espacio
      </a>
    );
  return (
    <a href="/sign-in" className={clase}>
      Entrar
    </a>
  );
}
