"use client";

import { useState, useTransition, type Dispatch, type FormEvent, type SetStateAction } from "react";
import type { Tarea } from "@/lib/datos";
import { BarraEncabezado, Encabezado } from "../simulador/encabezado";
import { guardarTareaWeb } from "./acciones";
import { fechaCorta, nuevoId, sumarDias, useHoy } from "./comun";
import { Icono } from "./icono";

// Pestaña "Tareas": como TasksScreen.kt, con la lista agrupada por fecha.

type Grupo = "Vencidas" | "Hoy" | "Mañana" | "Esta semana" | "Más adelante" | "Sin fecha";
const GRUPOS: Grupo[] = ["Vencidas", "Hoy", "Mañana", "Esta semana", "Más adelante", "Sin fecha"];

function grupoDe(t: Tarea, hoy: string): Grupo {
  if (!t.fecha) return "Sin fecha";
  if (t.fecha < hoy) return "Vencidas";
  if (t.fecha === hoy) return "Hoy";
  if (t.fecha === sumarDias(hoy, 1)) return "Mañana";
  if (t.fecha <= sumarDias(hoy, 7)) return "Esta semana";
  return "Más adelante";
}

export default function PestanaTareas({
  tareas,
  setTareas,
}: {
  tareas: Tarea[];
  setTareas: Dispatch<SetStateAction<Tarea[]>>;
}) {
  const hoy = useHoy();
  const [titulo, setTitulo] = useState("");
  const [fecha, setFecha] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [verHechas, setVerHechas] = useState(false);
  const [, empezar] = useTransition();

  const pendientes = tareas.filter((t) => !t.hecha);
  const hechas = tareas.filter((t) => t.hecha);
  const total = tareas.length;

  // Guarda en tu cuenta. Se ve el cambio al instante y luego se confirma con lo que quedó guardado.
  const guardar = (t: Tarea) =>
    empezar(async () => {
      setError(null);
      setTareas((l) => (t.borrada ? l.filter((x) => x.id !== t.id) : [t, ...l.filter((x) => x.id !== t.id)]));
      const r = await guardarTareaWeb(t);
      if (r.tarea) {
        const nueva = r.tarea;
        setTareas((l) => (nueva.borrada ? l.filter((x) => x.id !== nueva.id) : l.map((x) => (x.id === nueva.id ? nueva : x))));
      } else setError(r.error ?? "No se pudo guardar.");
    });

  const agregar = (e: FormEvent) => {
    e.preventDefault();
    const limpio = titulo.trim();
    if (!limpio) return;
    const ahora = new Date().toISOString();
    guardar({
      id: nuevoId(),
      titulo: limpio.charAt(0).toUpperCase() + limpio.slice(1),
      notas: "",
      fecha: fecha || null,
      hecha: false,
      hecha_en: null,
      creada: ahora,
      actualizada: ahora,
      borrada: false,
    });
    setTitulo("");
    setFecha("");
  };

  return (
    <div className="flex flex-col gap-3">
      <Encabezado
        compacto
        titulo="Tareas"
        subtitulo={pendientes.length === 0 ? "Todo al día" : pendientes.length === 1 ? "1 pendiente" : `${pendientes.length} pendientes`}
      >
        {total > 0 && (
          <>
            <div className="mt-3 flex text-xs text-white">
              <span>
                {hechas.length} de {total} completadas
              </span>
              <span className="ml-auto text-white/80">{Math.round((hechas.length / total) * 100)} %</span>
            </div>
            <BarraEncabezado avance={hechas.length / total} />
          </>
        )}
      </Encabezado>

      <form onSubmit={agregar} className="sim-card flex flex-col gap-2 p-3 sm:flex-row sm:items-center">
        <input
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          maxLength={300}
          placeholder="Nueva tarea (ej: entregar el taller de física)"
          aria-label="Nueva tarea"
          className="sim-input min-w-0 flex-1 px-3 py-2 text-sm"
        />
        <div className="flex gap-2">
          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            aria-label="Fecha (opcional)"
            className="sim-input min-w-0 flex-1 px-3 py-2 text-sm sm:w-40"
          />
          <button type="submit" disabled={!titulo.trim()} className="sim-btn shrink-0 px-4 py-2 text-sm font-semibold disabled:opacity-40">
            Agregar
          </button>
        </div>
      </form>
      {error && <p className="text-sm text-[var(--s-error)]">{error}</p>}

      {hoy === null ? (
        <div className="sim-card h-32 animate-pulse" aria-hidden />
      ) : pendientes.length === 0 ? (
        <p className="sim-card sim-muted px-4 py-6 text-center text-sm">No tienes tareas pendientes. ¡Bien!</p>
      ) : (
        GRUPOS.map((g) => {
          const lista = pendientes
            .filter((t) => grupoDe(t, hoy) === g)
            .sort((a, b) => (a.fecha ?? "").localeCompare(b.fecha ?? "") || b.creada.localeCompare(a.creada));
          if (lista.length === 0) return null;
          return (
            <section key={g}>
              <p className={`mb-1.5 px-1 text-[11px] font-bold tracking-wide uppercase ${g === "Vencidas" ? "text-[var(--s-error)]" : "sim-primary-text"}`}>
                {g} · {lista.length}
              </p>
              <ul className="flex flex-col gap-1.5">
                {lista.map((t) => (
                  <FilaTarea key={t.id} t={t} hoy={hoy} guardar={guardar} />
                ))}
              </ul>
            </section>
          );
        })
      )}

      {hechas.length > 0 && hoy !== null && (
        <section>
          <button
            type="button"
            onClick={() => setVerHechas((v) => !v)}
            aria-expanded={verHechas}
            className="sim-muted mb-1.5 flex items-center gap-1 px-1 text-[11px] font-bold tracking-wide uppercase"
          >
            <svg viewBox="0 0 24 24" width={14} height={14} fill="currentColor" aria-hidden className={`transition-transform ${verHechas ? "rotate-90" : ""}`}>
              <path d="M9.29 6.71a.996.996 0 0 0 0 1.41L13.17 12l-3.88 3.88a.996.996 0 1 0 1.41 1.41l4.59-4.59a.996.996 0 0 0 0-1.41L10.7 6.7c-.38-.38-1.02-.38-1.41.01z" />
            </svg>
            Completadas · {hechas.length}
          </button>
          {verHechas && (
            <ul className="flex flex-col gap-1.5">
              {hechas.map((t) => (
                <FilaTarea key={t.id} t={t} hoy={hoy} guardar={guardar} />
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}

function FilaTarea({ t, hoy, guardar }: { t: Tarea; hoy: string; guardar: (t: Tarea) => void }) {
  const [editando, setEditando] = useState(false);
  const [titulo, setTitulo] = useState(t.titulo);
  const [notas, setNotas] = useState(t.notas);
  const [fecha, setFecha] = useState(t.fecha ?? "");
  const vencida = !t.hecha && t.fecha !== null && t.fecha < hoy;

  if (editando)
    return (
      <li className="sim-card flex flex-col gap-2 p-3">
        <input value={titulo} onChange={(e) => setTitulo(e.target.value)} maxLength={300} aria-label="Nombre" className="sim-input px-3 py-2 text-sm" />
        <textarea
          value={notas}
          onChange={(e) => setNotas(e.target.value)}
          maxLength={5000}
          rows={3}
          placeholder="Notas"
          aria-label="Notas"
          className="sim-input resize-none px-3 py-2 text-sm"
        />
        <div className="flex flex-wrap items-center gap-2">
          <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} aria-label="Fecha" className="sim-input px-3 py-1.5 text-sm" />
          <button
            type="button"
            disabled={!titulo.trim()}
            onClick={() => {
              guardar({ ...t, titulo: titulo.trim(), notas, fecha: fecha || null });
              setEditando(false);
            }}
            className="sim-btn ml-auto px-4 py-1.5 text-sm font-semibold disabled:opacity-40"
          >
            Guardar
          </button>
          <button type="button" onClick={() => setEditando(false)} className="sim-outline-btn px-4 py-1.5 text-sm">
            Cancelar
          </button>
        </div>
      </li>
    );

  return (
    <li className="sim-card flex items-start gap-3 px-3 py-2.5">
      <button
        type="button"
        aria-label={t.hecha ? `Marcar «${t.titulo}» como pendiente` : `Marcar «${t.titulo}» como hecha`}
        onClick={() => guardar({ ...t, hecha: !t.hecha })}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-[11px] transition ${
          t.hecha ? "sim-check-on" : "sim-check hover:border-[var(--s-primary)]"
        }`}
      >
        {t.hecha && <Icono nombre="hecho" tam={13} />}
      </button>
      <div className="min-w-0 flex-1">
        <p className={`text-sm leading-snug break-words ${t.hecha ? "sim-muted line-through" : ""}`}>{t.titulo}</p>
        {t.notas && <p className="sim-muted mt-0.5 line-clamp-2 text-xs whitespace-pre-line">{t.notas}</p>}
        {t.fecha && (
          <span
            className={`mt-1 inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] ${
              vencida ? "bg-[color-mix(in_srgb,var(--s-error)_18%,transparent)] text-[var(--s-error)]" : "sim-etiqueta"
            }`}
          >
            <Icono nombre="fecha" tam={12} />
            {fechaCorta(t.fecha)}
          </span>
        )}
      </div>
      <div className="flex shrink-0 gap-0.5">
        <button type="button" onClick={() => setEditando(true)} aria-label={`Editar «${t.titulo}»`} className="sim-muted rounded-full p-1.5 hover:bg-[var(--s-surface-variant)]">
          <Icono nombre="editar" tam={17} />
        </button>
        <button type="button" onClick={() => guardar({ ...t, borrada: true })} aria-label={`Borrar «${t.titulo}»`} className="sim-muted rounded-full p-1.5 hover:bg-[var(--s-surface-variant)]">
          <Icono nombre="cerrar" tam={17} />
        </button>
      </div>
    </li>
  );
}
