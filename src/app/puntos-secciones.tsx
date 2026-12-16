"use client";

import { useEffect, useState } from "react";

type Seccion = { id: string; nombre: string };

// Líneas finas al lado izquierdo de la pantalla: muestran en qué sección vas y llevan a otra al tocarlos.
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
      className="fixed top-1/2 left-0 z-40 flex -translate-y-1/2 flex-col sm:left-4"
    >
      {secciones.map(({ id, nombre }) => {
        const activa = id === actual;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={nombre}
            aria-current={activa ? "true" : undefined}
            className="group flex h-6 items-center gap-3 pl-1 sm:h-7 sm:pl-0"
          >
            {/* Línea fina: la de la sección actual se alarga y se pone turquesa */}
            <span
              className={`block h-px transition-all duration-500 ease-out ${
                activa
                  ? "w-3.5 bg-accent sm:w-6"
                  : "w-2 bg-muted/35 group-hover:w-3.5 group-hover:bg-muted sm:w-4 sm:group-hover:w-5"
              }`}
            />
            {/* Nombre: al pasar el mouse; en pantallas grandes, también el de la sección actual */}
            <span
              className={`pointer-events-none hidden text-[11px] tracking-wide whitespace-nowrap transition-opacity duration-500 sm:block ${
                activa
                  ? "text-accent opacity-0 group-hover:opacity-100 xl:opacity-100"
                  : "text-muted opacity-0 group-hover:opacity-100"
              }`}
            >
              {nombre}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
