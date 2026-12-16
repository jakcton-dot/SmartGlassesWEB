"use client";

import { useEffect, useState } from "react";
import { producto } from "@/content/producto";

const SEGUNDOS_POR_ESCENA = 5;

// Vista POV: una foto de fondo y el texto de Even flotando encima, como en unas gafas.
export default function VistaGafas() {
  const { escenas } = producto;
  const [actual, setActual] = useState(0);
  // Cada vez que alguien toca un puntito, el temporizador vuelve a empezar.
  const [toques, setToques] = useState(0);

  useEffect(() => {
    // Si la persona pidió menos movimiento en su celular, no cambiamos de escena solos.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(
      () => setActual((i) => (i + 1) % escenas.length),
      SEGUNDOS_POR_ESCENA * 1000,
    );
    return () => clearInterval(id);
  }, [escenas.length, toques]);

  const elegir = (i: number) => {
    setActual(i);
    setToques((t) => t + 1);
  };

  const escena = escenas[actual];

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-10 rounded-[3rem] bg-accent/[0.04] blur-3xl" aria-hidden />

      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-night shadow-2xl shadow-black/40 sm:aspect-[4/3] md:aspect-[4/5]">
        {/* Fotos de fondo: se cruzan suavemente al cambiar de escena */}
        {escenas.map((e, i) => (
          <div
            key={e.foto}
            role="img"
            aria-label={e.lugar}
            aria-hidden={i !== actual}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              i === actual ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${e.foto})` }}
          />
        ))}

        {/* Oscurecemos la foto y le damos un borde de lente para que el texto se lea bien */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/35 to-night/80"
          aria-hidden
        />
        <div
          className="absolute inset-0 rounded-[2rem] shadow-[inset_0_0_80px_rgba(15,23,42,0.9)]"
          aria-hidden
        />

        {/* Lo que muestran las gafas */}
        <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
          <div className="flex items-center justify-between text-xs text-foreground/80">
            <span>👓 {escena.lugar}</span>
            <span className="flex items-center gap-2 text-accent-soft">
              <span className="latido h-2 w-2 rounded-full bg-accent" />
              Escuchando…
            </span>
          </div>

          <div key={actual} className="aparecer" aria-live="polite">
            <p className="mb-3 text-sm text-foreground/80">{escena.pedido}</p>
            <p className="brillo-fuerte text-xl font-medium leading-snug text-accent-soft md:text-2xl">
              {escena.respuesta}
            </p>
            <div className="mt-5 flex items-end gap-1" aria-hidden>
              {[3, 6, 9, 5, 8, 4, 7, 3, 6, 9, 5, 3].map((h, i) => (
                <span
                  key={i}
                  className="w-1.5 rounded-full bg-accent/70"
                  style={{ height: `${h * 3}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Puntitos para cambiar de escena a mano */}
      <div className="mt-5 flex justify-center gap-1">
        {escenas.map((e, i) => (
          <button
            key={e.foto}
            type="button"
            onClick={() => elegir(i)}
            aria-label={`Ver escena: ${e.lugar}`}
            aria-current={i === actual}
            className="flex h-8 w-8 items-center justify-center"
          >
            <span
              className={`block h-2.5 rounded-full transition-all ${
                i === actual ? "w-7 bg-accent" : "w-2.5 bg-muted/50 hover:bg-muted"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
