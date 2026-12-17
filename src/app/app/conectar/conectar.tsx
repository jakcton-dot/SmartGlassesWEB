"use client";

import { useState, useTransition } from "react";
import { crearConexion } from "./acciones";

// Botón que conecta la app de Android con esta cuenta y la vuelve a abrir.
export default function Conectar({ email }: { email: string }) {
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cargando, empezar] = useTransition();

  const conectar = () =>
    empezar(async () => {
      setError(null);
      const r = await crearConexion();
      if (r.url) {
        setUrl(r.url);
        window.location.href = r.url; // abre la app ya conectada
      } else setError(r.error ?? "No se pudo conectar.");
    });

  return (
    <div className="flex flex-col items-start gap-5">
      <p className="text-muted">
        Vas a conectar la app con <span className="text-foreground">{email}</span>. Tus tareas y gastos
        quedarán iguales en la app y en esta página.
      </p>
      {!url ? (
        <button
          type="button"
          onClick={conectar}
          disabled={cargando}
          className="rounded-full bg-accent px-6 py-3 font-medium text-night transition hover:bg-accent-soft disabled:opacity-60"
        >
          {cargando ? "Conectando…" : "Conectar y volver a la app"}
        </button>
      ) : (
        <a
          href={url}
          className="rounded-full bg-accent px-6 py-3 font-medium text-night transition hover:bg-accent-soft"
        >
          Abrir SmartGlasses AI
        </a>
      )}
      {url && <p className="text-sm text-muted">Si la app no se abrió sola, toca el botón de arriba.</p>}
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
