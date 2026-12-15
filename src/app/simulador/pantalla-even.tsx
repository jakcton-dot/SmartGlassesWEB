"use client";

import { useEffect, useRef } from "react";
import Orbe from "./orbe";
import { preguntas, type Ajustes } from "./datos";
import type { Even } from "./usar-even";

// Pestaña "Even": el círculo, el chat y los botones (como EvenScreen.kt).
export default function PantallaEven({
  even,
  ajustes,
  cambiarVoz,
}: {
  even: Even;
  ajustes: Ajustes;
  cambiarVoz: () => void;
}) {
  const chat = useRef<HTMLDivElement>(null);
  const { fase, mensajes, enVivo, conversacion } = even;

  // Baja el chat cuando llega texto nuevo.
  const ultimo = mensajes.at(-1)?.texto.length ?? 0;
  useEffect(() => {
    const el = chat.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [mensajes.length, ultimo, enVivo]);

  const modo = conversacion
    ? "En conversación"
    : fase === "reposo"
      ? "En reposo"
      : "Una pregunta";

  const estado = {
    reposo: mensajes.length ? "Listo." : "Toca «Conversar» o di «Hola Even».",
    espera: "Te escucho… toca una pregunta de ejemplo.",
    escuchando: "Escuchando…",
    pensando: "Pensando…",
    hablando: ajustes.voz ? "Hablando…" : "Respondiendo…",
  }[fase];

  const ocupado = fase === "escuchando" || fase === "pensando" || fase === "hablando";
  const vacio = mensajes.length === 0 && enVivo === null;

  return (
    <div className="flex h-full flex-col">
      {/* Encabezado */}
      <div className="flex items-center gap-2 px-4 pt-3">
        <div className="flex-1">
          <p className="text-xl font-bold">Even</p>
          <p className="sim-muted text-xs">{modo}</p>
        </div>
        <button type="button" onClick={cambiarVoz} aria-pressed={ajustes.voz} className="sim-chip px-2.5 py-1 text-xs">
          {ajustes.voz ? "🔊 Voz" : "💬 Texto"}
        </button>
        {mensajes.length > 0 && (
          <button type="button" onClick={even.borrarChat} className="sim-primary-text px-1.5 text-xs font-semibold">
            Limpiar
          </button>
        )}
      </div>

      {/* Círculo + estado (tocar el círculo lo calla) */}
      <button
        type="button"
        onClick={even.callar}
        aria-label="Callar a Even"
        className="flex flex-col items-center py-1"
      >
        <Orbe fase={fase} tam={vacio ? 150 : 84} />
        <span className="sim-muted px-6 text-center text-xs" aria-live="polite">
          {estado}
        </span>
      </button>

      {/* Chat */}
      <div ref={chat} className="sim-scroll flex-1 overflow-y-auto px-3 py-2">
        {vacio ? (
          <p className="sim-muted mt-4 px-5 text-center text-sm">
            Toca una pregunta de ejemplo de abajo y mira cómo te responde Even.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {mensajes.map((m) => (
              <Burbuja key={m.id} texto={m.texto || "…"} deUsuario={m.deUsuario} />
            ))}
            {enVivo !== null && <Burbuja texto={`${enVivo}…`} deUsuario enVivo />}
          </div>
        )}
      </div>

      {/* Preguntas de ejemplo */}
      <div className="sim-scroll flex gap-1.5 overflow-x-auto px-3 pb-2" aria-label="Preguntas de ejemplo">
        {preguntas.map((p) => (
          <button
            key={p.texto}
            type="button"
            disabled={ocupado}
            onClick={() => even.preguntar(p)}
            className="sim-chip shrink-0 px-2.5 py-1.5 text-xs whitespace-nowrap disabled:opacity-40"
          >
            {p.texto}
          </button>
        ))}
      </div>

      {/* Botones */}
      <div className="flex flex-col gap-1.5 px-3 pb-3">
        <button
          type="button"
          onClick={even.conversar}
          className={`h-11 w-full text-sm font-semibold ${conversacion ? "sim-btn sim-btn-error" : "sim-btn"}`}
        >
          {conversacion ? "⏹  Terminar conversación" : "🗣  Conversar"}
        </button>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={even.unaPregunta}
            disabled={ocupado}
            className="sim-tonal h-9 flex-1 text-xs font-medium disabled:opacity-50"
          >
            🎙 Una pregunta
          </button>
          <button type="button" onClick={even.callar} className="sim-tonal h-9 flex-1 text-xs font-medium">
            🔇 Callar
          </button>
        </div>
      </div>
    </div>
  );
}

function Burbuja({ texto, deUsuario, enVivo = false }: { texto: string; deUsuario: boolean; enVivo?: boolean }) {
  return (
    <div className={`flex items-end gap-1.5 ${deUsuario ? "justify-end" : "justify-start"}`}>
      {!deUsuario && <span className="sim-punto mb-1 h-2 w-2 shrink-0 rounded-full" aria-hidden />}
      <p
        className={`max-w-[82%] px-3 py-2 text-sm leading-snug ${
          deUsuario ? "sim-burbuja-yo" : "sim-burbuja-even"
        } ${enVivo ? "sim-muted italic opacity-80" : ""}`}
      >
        {texto}
      </p>
    </div>
  );
}
