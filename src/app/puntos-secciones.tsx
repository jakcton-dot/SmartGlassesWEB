"use client";

import { useEffect, useState } from "react";

type Seccion = { id: string; nombre: string };

// Puntitos a un lado de la pantalla: muestran en qué sección vas y llevan a otra al tocarlos.
export default function PuntosSecciones({ secciones }: { secciones: Seccion[] }) {
  const [actual, setActual] = useState(secciones[0]?.id);

  useEffect(() => {
    // La sección "actual" es la que está cruzando la mitad de la pantalla.
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) setActual(entrada.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    secciones.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observador.observe(el);
    });
    return () => observador.disconnect();
  }, [secciones]);

  return (
    <nav
      aria-label="Secciones de la página"
      className="fixed top-1/2 right-1 z-40 flex -translate-y-1/2 flex-col sm:right-4"
    >
      {secciones.map(({ id, nombre }) => {
        const activa = id === actual;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={nombre}
            aria-current={activa ? "true" : undefined}
            className="group flex h-6 w-6 items-center justify-center sm:h-7 sm:w-7"
          >
            {/* Nombre de la sección, solo en computador al pasar el mouse */}
            <span className="pointer-events-none absolute right-9 hidden rounded-full bg-night/90 px-3 py-1 text-xs whitespace-nowrap text-foreground opacity-0 transition group-hover:opacity-100 sm:block">
              {nombre}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                activa
                  ? "h-4 w-1.5 bg-accent shadow-[0_0_10px_rgba(20,184,166,0.8)] sm:h-5 sm:w-2"
                  : "h-1.5 w-1.5 bg-muted/40 group-hover:bg-muted sm:h-2 sm:w-2"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
