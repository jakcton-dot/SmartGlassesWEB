"use client";

import { useState, type Dispatch, type FormEvent, type SetStateAction } from "react";
import { opcionesFecha, textoFecha, type Tarea } from "./datos";
import { BarraEncabezado, Encabezado } from "./encabezado";

const fechaHoy = () => {
  const t = new Date().toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" });
  return t.charAt(0).toUpperCase() + t.slice(1);
};

// Pestaña "Tareas": pendientes y terminadas (como TasksScreen.kt).
export default function PantallaTareas({
  tareas,
  setTareas,
}: {
  tareas: Tarea[];
  setTareas: Dispatch<SetStateAction<Tarea[]>>;
}) {
  const [nueva, setNueva] = useState("");
  const [abierta, setAbierta] = useState<number | null>(null);
  const [verTerminadas, setVerTerminadas] = useState(false);

  const pendientes = tareas.filter((t) => !t.hecha);
  const terminadas = tareas.filter((t) => t.hecha);

  const agregar = (e: FormEvent) => {
    e.preventDefault();
    const titulo = nueva.trim();
    if (!titulo) return;
    setTareas((ts) => [...ts, { id: Date.now(), titulo, dias: null, hecha: false }]);
    setNueva("");
  };
  const cambiar = (id: number, cambio: Partial<Tarea>) =>
    setTareas((ts) => ts.map((t) => (t.id === id ? { ...t, ...cambio } : t)));
  const eliminar = (id: number) => setTareas((ts) => ts.filter((t) => t.id !== id));

  const resumen =
    pendientes.length === 0 ? "Todo al día" : pendientes.length === 1 ? "1 pendiente" : `${pendientes.length} pendientes`;
  const total = tareas.length;
  const hechas = terminadas.length;

  const tarjeta = (t: Tarea) => {
    const fecha = textoFecha(t.dias);
    const expandida = abierta === t.id;
    return (
      <li key={t.id} className="sim-card p-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => cambiar(t.id, { hecha: !t.hecha })}
            aria-label={t.hecha ? `Marcar «${t.titulo}» como pendiente` : `Marcar «${t.titulo}» como terminada`}
            aria-pressed={t.hecha}
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 text-xs ${
              t.hecha ? "sim-check-on" : "sim-check"
            }`}
          >
            {t.hecha && "✓"}
          </button>
          <button
            type="button"
            onClick={() => setAbierta(expandida ? null : t.id)}
            aria-expanded={expandida}
            className="flex flex-1 items-center gap-2 text-left"
          >
            <span className="flex-1">
              <span className={`block text-sm ${t.hecha ? "sim-muted line-through" : ""}`}>{t.titulo}</span>
              {fecha && <span className="sim-muted block text-xs">📅 {fecha}</span>}
            </span>
            <span className="sim-muted text-xs" aria-hidden>
              {expandida ? "▴" : "▾"}
            </span>
          </button>
        </div>

        {expandida && (
          <div className="mt-3 flex flex-col gap-2 pl-7">
            <p className="sim-muted text-xs">Para cuándo</p>
            <div className="flex flex-wrap gap-1.5">
              {opcionesFecha.map((o) => (
                <button
                  key={o.nombre}
                  type="button"
                  aria-pressed={t.dias === o.dias}
                  onClick={() => cambiar(t.id, { dias: o.dias })}
                  className="sim-chip px-2 py-1 text-xs"
                >
                  {o.nombre}
                </button>
              ))}
              {t.dias !== null && (
                <button type="button" onClick={() => cambiar(t.id, { dias: null })} className="sim-chip px-2 py-1 text-xs">
                  Sin fecha
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => eliminar(t.id)}
              className="sim-outline-btn mt-1 self-start px-3 py-1 text-xs"
            >
              Eliminar
            </button>
          </div>
        )}
      </li>
    );
  };

  return (
    <div className="sim-scroll sim-fondo flex h-full flex-col overflow-y-auto px-3 pt-2 pb-4">
      <div className="mb-3">
        <Encabezado titulo="Tareas" antetitulo={fechaHoy()} subtitulo={resumen}>
          {total > 0 && (
            <>
              <div className="mt-3 flex text-[10px] text-white">
                <span>
                  {hechas} de {total} completadas
                </span>
                <span className="ml-auto text-white/80">{Math.round((hechas / total) * 100)} %</span>
              </div>
              <BarraEncabezado avance={hechas / total} />
            </>
          )}
        </Encabezado>
      </div>

      <form onSubmit={agregar} className="mb-2 flex gap-2">
        <input
          value={nueva}
          onChange={(e) => setNueva(e.target.value)}
          placeholder="Nueva tarea…"
          aria-label="Nueva tarea"
          maxLength={60}
          className="sim-input min-w-0 flex-1 px-3 py-2 text-sm"
        />
        <button
          type="submit"
          disabled={!nueva.trim()}
          aria-label="Agregar tarea"
          className="sim-btn w-10 text-lg disabled:opacity-40"
        >
          +
        </button>
      </form>
      <p className="sim-muted mb-3 text-[11px] leading-snug">
        También puedes decirle a Even: «agrega tarea: ensayo de sociales para el viernes».
      </p>

      <ul className="flex flex-col gap-2">{pendientes.map(tarjeta)}</ul>

      {terminadas.length > 0 && (
        <div className="mt-4">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setVerTerminadas((v) => !v)}
              aria-expanded={verTerminadas}
              className="sim-primary-text text-xs font-semibold"
            >
              {(verTerminadas ? "▾ " : "▸ ") + `Terminadas (${terminadas.length})`}
            </button>
            {verTerminadas && (
              <button
                type="button"
                onClick={() => setTareas((ts) => ts.filter((t) => !t.hecha))}
                className="sim-primary-text text-xs"
              >
                Borrar terminadas
              </button>
            )}
          </div>
          {verTerminadas && <ul className="mt-2 flex flex-col gap-2">{terminadas.map(tarjeta)}</ul>}
        </div>
      )}
    </div>
  );
}
