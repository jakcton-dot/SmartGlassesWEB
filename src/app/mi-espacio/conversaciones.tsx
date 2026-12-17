"use client";

import { useMemo, useState, useTransition, type Dispatch, type SetStateAction } from "react";
import type { Conversacion, Origen } from "@/lib/datos";
import { Encabezado } from "../simulador/encabezado";
import { borrarConversacionWeb, renombrarConversacionWeb } from "./acciones";
import { Icono, IconoEnCirculo, type NombreIcono } from "./icono";

// Las conversaciones con Even que guardaste a propósito en la app («guarda esta conversación»).
// Aquí las lees, les cambias el nombre, las copias o las borras (y lo mismo pasa en la app).

const origenes: Record<Origen, { nombre: string; icono: NombreIcono }> = {
  voz: { nombre: "Por voz", icono: "voz" },
  app: { nombre: "Desde la app", icono: "celular" },
  gafas: { nombre: "Desde las gafas", icono: "gafas" },
};

const fechaLarga = (iso: string) =>
  new Date(iso)
    .toLocaleString("es-CO", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" })
    .replace(".", "");

/** Sin tildes ni mayúsculas, para que el buscador encuentre «fisica» en «Física». */
const simple = (t: string) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

const comoTexto = (c: Conversacion) =>
  [c.titulo, fechaLarga(c.guardada_en), "", ...c.mensajes.map((m) => `${m.de_usuario ? "Tú" : "Even"}: ${m.texto}\n`)]
    .join("\n")
    .trim();

export default function PestanaConversaciones({
  conversaciones,
  setConversaciones,
}: {
  conversaciones: Conversacion[];
  setConversaciones: Dispatch<SetStateAction<Conversacion[]>>;
}) {
  const [abierta, setAbierta] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState("");

  const lista = useMemo(() => {
    const palabras = simple(busqueda).split(/\s+/).filter(Boolean);
    if (palabras.length === 0) return conversaciones;
    return conversaciones.filter((c) => {
      const todo = simple([c.titulo, ...c.mensajes.map((m) => m.texto)].join(" "));
      return palabras.every((p) => todo.includes(p));
    });
  }, [conversaciones, busqueda]);

  const actual = conversaciones.find((c) => c.id === abierta);
  if (actual) {
    return (
      <Detalle
        c={actual}
        volver={() => setAbierta(null)}
        cambiada={(nueva) => setConversaciones((cs) => cs.map((x) => (x.id === nueva.id ? nueva : x)))}
        borrada={() => {
          setConversaciones((cs) => cs.filter((x) => x.id !== actual.id));
          setAbierta(null);
        }}
      />
    );
  }

  const total = conversaciones.length;
  return (
    <div className="flex flex-col gap-3">
      <Encabezado
        compacto
        titulo="Conversaciones"
        subtitulo={total === 0 ? "Las que guardes con Even aparecen aquí" : total === 1 ? "1 conversación guardada" : `${total} conversaciones guardadas`}
      />

      {total === 0 ? (
        <div className="sim-card flex flex-col items-center gap-3 px-4 py-8 text-center">
          <IconoEnCirculo nombre="conversaciones" color="var(--s-primary)" tam={48} />
          <p className="text-sm font-semibold">Aún no tienes conversaciones guardadas</p>
          <p className="sim-muted max-w-xs text-sm">Dile a Even «guarda esta conversación» y aparecerá aquí.</p>
        </div>
      ) : (
        <>
          <label className="sim-input flex items-center gap-2 px-3 py-2">
            <Icono nombre="buscar" tam={18} className="sim-muted" />
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por palabras"
              aria-label="Buscar en tus conversaciones"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            />
          </label>

          {lista.length === 0 ? (
            <p className="sim-card sim-muted px-4 py-6 text-center text-sm">Ninguna conversación tiene «{busqueda.trim()}».</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {lista.map((c) => {
                const o = origenes[c.origen] ?? origenes.app;
                const ultimo = c.mensajes.at(-1);
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setAbierta(c.id);
                        window.scrollTo({ top: 0 });
                      }}
                      className="sim-card flex w-full items-center gap-3 p-3 text-left transition hover:brightness-110"
                    >
                      <IconoEnCirculo nombre="conversaciones" color="var(--s-primary)" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{c.titulo || "Conversación sin nombre"}</span>
                        {ultimo && <span className="sim-muted block truncate text-xs">{ultimo.texto}</span>}
                        <span className="sim-muted mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]" suppressHydrationWarning>
                          <span>{fechaLarga(c.guardada_en)}</span>
                          <span className="flex items-center gap-1">
                            <Icono nombre={o.icono} tam={12} />
                            {o.nombre}
                          </span>
                          <span>
                            {c.mensajes.length} {c.mensajes.length === 1 ? "mensaje" : "mensajes"}
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </div>
  );
}

function Detalle({
  c,
  volver,
  cambiada,
  borrada,
}: {
  c: Conversacion;
  volver: () => void;
  cambiada: (c: Conversacion) => void;
  borrada: () => void;
}) {
  const [editando, setEditando] = useState(false);
  const [nombre, setNombre] = useState(c.titulo);
  const [confirmar, setConfirmar] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const [ocupado, empezar] = useTransition();
  const o = origenes[c.origen] ?? origenes.app;

  const avisar = (t: string) => {
    setAviso(t);
    window.setTimeout(() => setAviso(null), 2200);
  };

  const guardarNombre = () =>
    empezar(async () => {
      const r = await renombrarConversacionWeb(c.id, nombre);
      if (r.conversacion) {
        cambiada(r.conversacion);
        setEditando(false);
      } else avisar(r.error ?? "No se pudo guardar");
    });

  const borrar = () =>
    empezar(async () => {
      const r = await borrarConversacionWeb(c.id);
      if (r.ok) borrada();
      else avisar(r.error ?? "No se pudo borrar");
    });

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(comoTexto(c));
      avisar("Copiada");
    } catch {
      avisar("No se pudo copiar");
    }
  };

  const botonIcono = "sim-muted rounded-full p-2 hover:bg-[var(--s-surface-variant)] disabled:opacity-40";

  return (
    <div className="flex flex-col gap-3">
      <div className="sim-card flex flex-col gap-2 p-3">
        <div className="flex items-center gap-1">
          <button type="button" onClick={volver} aria-label="Volver a la lista" className={botonIcono}>
            <Icono nombre="atras" tam={20} />
          </button>
          <span className="flex-1" />
          {aviso && (
            <span role="status" className="sim-primary-text px-2 text-xs font-semibold">
              {aviso}
            </span>
          )}
          <button type="button" onClick={() => setEditando((e) => !e)} aria-label="Cambiar el nombre" className={botonIcono}>
            <Icono nombre="editar" tam={19} />
          </button>
          <button type="button" onClick={copiar} aria-label="Copiar como texto" className={botonIcono}>
            <Icono nombre="copiar" tam={19} />
          </button>
          <button type="button" onClick={() => setConfirmar(true)} aria-label="Borrar la conversación" className={botonIcono}>
            <Icono nombre="borrar" tam={19} />
          </button>
        </div>

        {editando ? (
          <form
            className="flex flex-wrap gap-2 px-1"
            onSubmit={(e) => {
              e.preventDefault();
              guardarNombre();
            }}
          >
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              maxLength={120}
              autoFocus
              aria-label="Nombre de la conversación"
              className="sim-input min-w-0 flex-1 px-3 py-2 text-sm"
            />
            <button type="submit" disabled={ocupado || !nombre.trim()} className="sim-btn px-4 py-2 text-sm font-semibold disabled:opacity-40">
              Guardar
            </button>
          </form>
        ) : (
          <h2 className="px-1 text-lg font-semibold">{c.titulo || "Conversación sin nombre"}</h2>
        )}
        <p className="sim-muted flex flex-wrap items-center gap-x-2 px-1 text-xs" suppressHydrationWarning>
          <span>{fechaLarga(c.guardada_en)}</span>
          <span className="flex items-center gap-1">
            <Icono nombre={o.icono} tam={13} />
            {o.nombre}
          </span>
        </p>

        {confirmar && (
          <div role="alertdialog" aria-label="Confirmar borrado" className="sim-tonal mt-1 flex flex-wrap items-center gap-2 rounded-2xl p-3 text-sm">
            <span className="min-w-0 flex-1">¿Borrar esta conversación? También se borra de la app.</span>
            <button type="button" onClick={() => setConfirmar(false)} className="sim-outline-btn px-3 py-1.5 text-sm">
              Cancelar
            </button>
            <button type="button" onClick={borrar} disabled={ocupado} className="sim-btn-error px-3 py-1.5 text-sm font-semibold disabled:opacity-40">
              Borrar
            </button>
          </div>
        )}
      </div>

      <ol className="sim-card flex flex-col gap-2 p-3" aria-label="Mensajes">
        {c.mensajes.length === 0 && <li className="sim-muted py-4 text-center text-sm">Esta conversación no tiene mensajes.</li>}
        {c.mensajes.map((m, i) => (
          <li key={i} className={`flex ${m.de_usuario ? "justify-end" : "justify-start"}`}>
            <p
              className={`max-w-[85%] px-3.5 py-2 text-sm leading-relaxed break-words whitespace-pre-wrap ${m.de_usuario ? "sim-burbuja-yo" : "sim-burbuja-even"}`}
            >
              <span className="sr-only">{m.de_usuario ? "Tú: " : "Even: "}</span>
              {m.texto}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
