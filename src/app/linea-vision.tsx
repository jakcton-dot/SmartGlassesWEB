"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { DibujoCelular, DibujoGafasConectadas, DibujoGafasSolas } from "./dibujos";

type Etapa = { etapa: string; titulo: string; texto: string };

const dibujos = [DibujoCelular, DibujoGafasConectadas, DibujoGafasSolas];

// Línea de tiempo de "La visión": se llena de turquesa a medida que deslizas
// y cada etapa se ilumina al llegar a ella.
export default function LineaVision({ etapas }: { etapas: Etapa[] }) {
  const caja = useRef<HTMLOListElement>(null);
  const [avance, setAvance] = useState(0);

  useEffect(() => {
    // Con menos movimiento, la línea aparece completa de una.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setAvance(1));
      return () => cancelAnimationFrame(id);
    }
    let pendiente = 0;
    const medir = () => {
      pendiente = 0;
      const el = caja.current;
      if (!el) return;
      // Se mide con la sección completa: empieza a llenarse cuando la sección
      // va subiendo por la pantalla y queda completa justo cuando se acomoda arriba.
      const seccion = el.closest("section") ?? el;
      const arriba = seccion.getBoundingClientRect().top;
      const recorrido = window.innerHeight * 0.75;
      const valor = 1 - arriba / recorrido;
      setAvance(Math.min(1, Math.max(0, valor)));
    };
    const alDeslizar = () => {
      if (!pendiente) pendiente = requestAnimationFrame(medir);
    };
    alDeslizar();
    window.addEventListener("scroll", alDeslizar, { passive: true });
    window.addEventListener("resize", alDeslizar);
    return () => {
      window.removeEventListener("scroll", alDeslizar);
      window.removeEventListener("resize", alDeslizar);
      cancelAnimationFrame(pendiente);
    };
  }, []);

  const ultima = Math.max(1, etapas.length - 1);

  return (
    <ol ref={caja} className="relative grid gap-10 md:grid-cols-3 md:gap-6">
      {/* La línea: vertical en el celular, horizontal en computador */}
      <div
        aria-hidden
        className="absolute top-3 bottom-3 left-[11px] w-0.5 bg-border md:top-[11px] md:right-[16.66%] md:bottom-auto md:left-[16.66%] md:h-0.5 md:w-auto"
      >
        <div
          className="linea-llena absolute top-0 left-0 bg-accent shadow-[0_0_12px_rgba(20,184,166,0.8)]"
          style={{ "--avance": avance } as CSSProperties}
        />
      </div>

      {etapas.map((v, i) => {
        const Dibujo = dibujos[i] ?? DibujoGafasSolas;
        const encendida = avance >= i / ultima - 0.02;
        return (
          <li
            key={v.etapa}
            className="relative pl-10 md:pl-0"
            data-aparecer=""
            style={{ "--orden": i + 1 } as CSSProperties}
          >
            {/* Punto que se ilumina */}
            <span
              aria-hidden
              className={`absolute top-1 left-0 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all duration-500 md:static md:mx-auto md:mb-6 ${
                encendida
                  ? "border-accent bg-accent shadow-[0_0_16px_rgba(20,184,166,0.9)]"
                  : "border-border bg-background"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${encendida ? "bg-night" : "bg-border"}`} />
            </span>

            <div
              className={`rounded-2xl border p-7 transition-colors duration-500 ${
                encendida ? "border-accent/70 bg-accent/10" : "border-border bg-card"
              }`}
            >
              <div
                className={`mb-4 transition-opacity duration-500 ${encendida ? "opacity-100" : "opacity-40"}`}
              >
                <Dibujo />
              </div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">{v.etapa}</p>
              <h3 className="mb-2 text-xl font-semibold">{v.titulo}</h3>
              <p className="text-muted">{v.texto}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
