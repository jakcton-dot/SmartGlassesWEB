"use client";

import { useState, type CSSProperties } from "react";
import { producto } from "@/content/producto";
import Orbe from "./orbe";
import { tamGafas, type Ajustes } from "./datos";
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
            <span>{even.conversacion ? "EVEN · EN CONVERSACIÓN" : "EVEN · DI «HOLA EVEN»"}</span>
            <span className="ml-auto font-normal" suppressHydrationWarning>
              {hora()}
            </span>
          </div>
          {even.pregunta && <p className="sim-hud-pregunta mb-1 line-clamp-2">› {even.pregunta}</p>}
          <p className="sim-hud-respuesta">{respuesta || "…"}</p>
          <p className="mt-1 text-[10px] opacity-60">{estado}</p>
        </div>
      </div>

      {/* Controles */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-b from-transparent to-black/80 px-3 pt-8 pb-3">
        <button
          type="button"
          onClick={cambiarVoz}
          aria-pressed={ajustes.voz}
          className="sim-hud-chip self-start rounded-lg px-2.5 py-1 text-xs"
        >
          {ajustes.voz ? "🔊 Voz + texto" : "💬 Solo texto"}
        </button>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={even.unaPregunta}
            disabled={ocupado || even.conversacion}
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
