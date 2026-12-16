"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Orbe from "./orbe";
import { preguntas, type Ajustes, type Gasto } from "./datos";
import type { Even } from "./usar-even";
import { ChipEncabezado, Encabezado } from "./encabezado";
import { GraficoPastel } from "./pantalla-gastos";

// Pestaña "Even": el círculo, el chat y los botones (como EvenScreen.kt).
export default function PantallaEven({
  even,
  ajustes,
  cambiarVoz,
  gastos,
}: {
  even: Even;
  ajustes: Ajustes;
  cambiarVoz: () => void;
  gastos: Gasto[];
}) {
  const chat = useRef<HTMLDivElement>(null);
  const [aviso, setAviso] = useState(false);
  const avisoRef = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(avisoRef.current), []);
  // "Guardar": como en la app, solo cuando tú lo pides. En la demo solo muestra el aviso.
  const guardar = () => {
    setAviso(true);
    window.clearTimeout(avisoRef.current);
    avisoRef.current = window.setTimeout(() => setAviso(false), 2200);
  };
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
    <div className="sim-fondo relative flex h-full flex-col">
      {/* Encabezado con degradado (como en EvenScreen.kt) */}
      <div className="px-3 pt-2">
        <Encabezado titulo="Even" subtitulo={modo} compacto>
          <div className="sim-scroll mt-2.5 flex gap-1.5 overflow-x-auto">
            <ChipEncabezado onClick={cambiarVoz} activo>
              {ajustes.voz ? "🔊 Voz + texto" : "💬 Solo texto"}
            </ChipEncabezado>
            {mensajes.length > 0 && (
              <>
                <ChipEncabezado onClick={guardar}>💾 Guardar</ChipEncabezado>
                <ChipEncabezado onClick={even.borrarChat}>Limpiar</ChipEncabezado>
              </>
            )}
          </div>
        </Encabezado>
      </div>
      {aviso && (
        <p
          role="status"
          className="aparecer absolute inset-x-0 top-24 z-10 mx-auto w-fit rounded-full bg-black/80 px-3 py-1.5 text-xs text-white"
        >
          ✓ Conversación guardada
        </p>
      )}

      {/* Círculo + estado (tocar el círculo lo calla) */}
      <button
        type="button"
        onClick={even.callar}
        aria-label="Callar a Even"
        className="flex flex-col items-center py-1"
      >
        <Orbe fase={fase} tam={vacio ? 120 : 64} />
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
              <Burbuja key={m.id} texto={m.texto || "…"} deUsuario={m.deUsuario}>
                {m.grafico && m.texto && <GraficoPastel gastos={gastos} />}
              </Burbuja>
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

function Burbuja({
  texto,
  deUsuario,
  enVivo = false,
  children,
}: {
  texto: string;
  deUsuario: boolean;
  enVivo?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`flex items-end gap-1.5 ${deUsuario ? "justify-end" : "justify-start"}`}>
      {!deUsuario && <span className="sim-punto mb-1 h-2 w-2 shrink-0 rounded-full" aria-hidden />}
      <div
        className={`max-w-[82%] px-3 py-2 text-sm leading-snug ${
          deUsuario ? "sim-burbuja-yo" : "sim-burbuja-even"
        } ${enVivo ? "sim-muted italic opacity-80" : ""}`}
      >
        <p>{texto}</p>
        {children}
      </div>
    </div>
  );
}
