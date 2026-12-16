"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { producto } from "@/content/producto";
import Orbe from "./orbe";
import { ruta, tamGafas, type Ajustes, type Flecha } from "./datos";

// Cada cuánto avanza la ruta de ejemplo (en milisegundos).
const MS_POR_PASO = 2800;
import type { Even } from "./usar-even";

const hora = () =>
  new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit", hour12: false });

// Pestaña "Gafas": el cristal de las gafas encima de una foto POV (como GlassesViewScreen.kt).
export default function PantallaGafas({
  even,
  ajustes,
  cambiarVoz,
}: {
  even: Even;
  ajustes: Ajustes;
  cambiarVoz: () => void;
}) {
  const [escena, setEscena] = useState(0);
  // Navegación: null = sin ruta; si no, el paso de la ruta que se ve en el cristal.
  const [paso, setPaso] = useState<number | null>(null);
  const navegando = paso !== null;
  const indicacion = paso !== null ? ruta[paso] : null;

  // La ruta de ejemplo avanza sola hasta "Llegaste a tu destino" y luego se cierra.
  useEffect(() => {
    if (paso === null) return;
    const ultimo = paso >= ruta.length - 1;
    const t = window.setTimeout(() => setPaso(ultimo ? null : paso + 1), ultimo ? MS_POR_PASO * 1.6 : MS_POR_PASO);
    return () => window.clearTimeout(t);
  }, [paso]);
  const { escenas } = producto;
  const actual = escenas[escena % escenas.length];
  const px = tamGafas.find((t) => t.id === ajustes.gafasTam)?.px ?? 17;
  const ocupado = even.fase === "escuchando" || even.fase === "pensando" || even.fase === "hablando";

  // Las gafas tienen poco espacio: si la respuesta es larga, se ve el final.
  const respuesta = even.respuesta.length > 180 ? "…" + even.respuesta.slice(-180) : even.respuesta;
  const estado = { reposo: "En reposo", espera: "Te escucho", escuchando: "Escuchando…", pensando: "Pensando…", hablando: "Hablando…" }[
    even.fase
  ];

  const posicion = {
    arriba: "justify-start pt-10",
    centro: "justify-center pb-20",
    abajo: "justify-end pb-32",
  }[ajustes.gafasPos];

  return (
    <div className="relative h-full overflow-hidden bg-black">
      {/* La "cámara": foto POV */}
      <div
        role="img"
        aria-label={actual.lugar}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${actual.foto})` }}
      />
      <div className="absolute inset-0 bg-black/25" aria-hidden />

      <button
        type="button"
        onClick={() => setEscena((e) => e + 1)}
        className="absolute top-3 right-3 z-10 rounded-full bg-black/50 px-2.5 py-1 text-[11px] text-white backdrop-blur"
      >
        📍 Cambiar lugar
      </button>

      {/* El cristal de las gafas */}
      <div className={`absolute inset-0 flex flex-col items-center px-4 ${posicion}`}>
        <div
          className="sim-hud w-full rounded-[18px] p-3.5"
          style={{ "--hud-px": `${px}px` } as CSSProperties}
          aria-live="polite"
        >
          <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold">
            <Orbe fase={even.fase} tam={24} color="var(--s-hud)" />
            <span>
              {navegando
                ? indicacion?.flecha === "llegada"
                  ? "NAVEGACIÓN · MAPA"
                  : "IR A ESTADIO"
                : even.conversacion
                  ? "EVEN · EN CONVERSACIÓN"
                  : "EVEN · DI «HOLA EVEN»"}
            </span>
            <span className="ml-auto font-normal" suppressHydrationWarning>
              {hora()}
            </span>
          </div>
          {indicacion ? (
            <div key={paso} className="aparecer flex items-center gap-3">
              <FlechaNav flecha={indicacion.flecha} />
              <div className="min-w-0">
                {indicacion.distancia && <p className="sim-hud-respuesta font-bold">{indicacion.distancia}</p>}
                <p className="sim-hud-pregunta leading-snug opacity-100">{indicacion.texto}</p>
              </div>
            </div>
          ) : (
            <>
              {even.pregunta && <p className="sim-hud-pregunta mb-1 line-clamp-2">› {even.pregunta}</p>}
              <p className="sim-hud-respuesta">{respuesta || "…"}</p>
              <p className="mt-1 text-[10px] opacity-60">{estado}</p>
            </>
          )}
        </div>
      </div>

      {/* Controles */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-b from-transparent to-black/80 px-3 pt-8 pb-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={cambiarVoz}
            aria-pressed={ajustes.voz}
            className="sim-hud-chip rounded-lg px-2.5 py-1 text-xs"
          >
            {ajustes.voz ? "🔊 Voz + texto" : "💬 Solo texto"}
          </button>
          <button
            type="button"
            onClick={() => setPaso(navegando ? null : 0)}
            aria-pressed={navegando}
            className="sim-hud-chip rounded-lg px-2.5 py-1 text-xs"
          >
            {navegando ? "⏹ Terminar ruta" : "🧭 Llévame al estadio"}
          </button>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={even.unaPregunta}
            disabled={ocupado || even.conversacion || navegando}
            className="sim-hud-btn h-10 flex-1 rounded-full text-sm font-bold text-black disabled:opacity-50"
          >
            🎙 Preguntar
          </button>
          <button
            type="button"
            onClick={even.conversar}
            className={`h-10 flex-1 rounded-full text-sm font-bold text-black ${
              even.conversacion ? "bg-[#FF6B6B]" : "bg-white"
            }`}
          >
            {even.conversacion ? "⏹ Terminar" : "🗣 Conversar"}
          </button>
        </div>
      </div>
    </div>
  );
}

// Flecha grande de la navegación, del color de las gafas (como NavArrow en Navigation.kt).
function FlechaNav({ flecha }: { flecha: Flecha }) {
  const trazo = {
    recto: "M24 40 V10 M14 20 L24 10 L34 20",
    derecha: "M16 40 V24 Q16 16 24 16 H36 M28 8 L36 16 L28 24",
    izquierda: "M32 40 V24 Q32 16 24 16 H12 M20 8 L12 16 L20 24",
    glorieta: "M24 42 V32 M24 32 A8 8 0 1 1 30 18 L38 10 M31 9 H38 V16",
    llegada: "M16 42 V8 M16 9 H34 L29 15 L34 21 H16",
  }[flecha];
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden
      className="h-12 w-12 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={trazo} />
    </svg>
  );
}
