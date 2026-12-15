"use client";

import { useEffect, useState } from "react";

type Notificacion = { icono: string; texto: string };

const SEGUNDOS_ENTRE_NOTIFICACIONES = 1.1;

// Un celular dibujado con líneas turquesa al que le llegan notificaciones una tras otra.
// Cuando se llena, se vacía y vuelve a empezar.
export default function CelularNotificaciones({ notificaciones }: { notificaciones: Notificacion[] }) {
  const total = notificaciones.length;
  // Cuántas notificaciones se ven. Con menos movimiento se ven todas y quietas.
  const [visibles, setVisibles] = useState(total);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let paso = 0;
    // Una "pausa" de 2 pasos con el celular lleno antes de vaciarlo.
    const ciclo = total + 3;
    const id = setInterval(() => {
      paso = (paso + 1) % ciclo;
      setVisibles(Math.min(paso, total));
    }, SEGUNDOS_ENTRE_NOTIFICACIONES * 1000);
    return () => clearInterval(id);
  }, [total]);

  return (
    <div className="relative mx-auto h-[23rem] w-[13.5rem]">
      <div className="absolute -inset-4 rounded-[3rem] bg-accent/10 blur-2xl" aria-hidden />

      {/* El celular: dibujo de líneas */}
      <svg
        viewBox="0 0 216 368"
        aria-hidden
        className="dibujo absolute inset-0 h-full w-full text-accent"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
      >
        <rect x="4" y="4" width="208" height="360" rx="34" className="fill-night/80" />
        <rect x="80" y="16" width="56" height="12" rx="6" strokeWidth={2} />
        <path d="M84 346 h48" strokeWidth={3} />
        <path d="M212 90 v40" strokeWidth={4} />
      </svg>

      {/* La hora y las notificaciones */}
      <div className="absolute inset-x-4 top-11 bottom-8 flex flex-col">
        <p className="mb-3 text-center text-3xl font-semibold text-foreground/90">9:41</p>
        <ul className="flex flex-col gap-2" aria-label="Notificaciones que llegan al celular">
          {notificaciones.map((n, i) => (
            <li
              key={n.texto}
              className={`flex items-center gap-2 rounded-xl border border-accent/25 bg-card/95 px-3 py-2 text-xs leading-snug shadow-lg transition-all duration-500 ${
                i < visibles ? "translate-y-0 scale-100 opacity-100" : "-translate-y-2 scale-95 opacity-0"
              }`}
            >
              <span aria-hidden className="text-base">
                {n.icono}
              </span>
              <span className="text-foreground/90">{n.texto}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
