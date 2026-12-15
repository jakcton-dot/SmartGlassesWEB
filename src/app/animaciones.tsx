"use client";

import { useEffect } from "react";

// Hace que lo marcado con data-aparecer aparezca subiendo suave al llegar a su sección.
// Si la persona pidió menos movimiento en su celular, no hace nada: todo se ve de una.
export default function Animaciones() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elementos = document.querySelectorAll<HTMLElement>("[data-aparecer]");
    const alto = window.innerHeight;

    // Lo que ya se ve en la pantalla al abrir no se esconde, para que no parpadee.
    elementos.forEach((el) => {
      if (el.getBoundingClientRect().top < alto * 0.9) el.classList.add("visible");
    });
    document.documentElement.classList.add("con-animaciones");

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");
            observador.unobserve(entrada.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    elementos.forEach((el) => {
      if (!el.classList.contains("visible")) observador.observe(el);
    });

    return () => observador.disconnect();
  }, []);

  return null;
}
