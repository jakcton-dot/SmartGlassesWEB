"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useAuth } from "@workos-inc/authkit-nextjs/components";
import { guardarAjustes, leerAjustes } from "./acciones";
import {
  ajustesIniciales,
  gastosIniciales,
  tareasIniciales,
  variablesTema,
  type Ajustes,
  type Gasto,
  type Tarea,
} from "./datos";
import { useEven } from "./usar-even";
import PantallaEven from "./pantalla-even";
import PantallaTareas from "./pantalla-tareas";
import PantallaGafas from "./pantalla-gafas";
import PantallaGastos from "./pantalla-gastos";
import PantallaAjustes from "./pantalla-ajustes";

export type Nube = "demo" | "guardando" | "guardado" | "error";

const pestanas = [
  { icono: "✦", nombre: "Even" },
  { icono: "☑", nombre: "Tareas" },
  { icono: "💰", nombre: "Gastos" },
  { icono: "👓", nombre: "Gafas" },
  { icono: "⚙", nombre: "Ajustes" },
];

// Simulador de la app de Android de Even, dentro de un celular dibujado.
// Todo es de ejemplo y vive solo mientras la página está abierta.
export default function Simulador() {
  const [pestana, setPestana] = useState(0);
  const [ajustes, setAjustes] = useState<Ajustes>(ajustesIniciales);
  const [tareas, setTareas] = useState<Tarea[]>(tareasIniciales);
  const [gastos, setGastos] = useState<Gasto[]>(gastosIniciales);
  const even = useEven(tareas, setTareas, gastos, setGastos);
  const GAFAS = 3;

  // ---- Ajustes guardados en tu cuenta (Supabase) ----
  // Sin sesión: el simulador es una demo y no guarda nada.
  const { user, loading } = useAuth();
  const [nube, setNube] = useState<Nube>("demo");
  const timer = useRef<number | undefined>(undefined);
  // Los ajustes más nuevos, aunque cambies varias cosas muy rápido.
  const ultimos = useRef<Ajustes>(ajustesIniciales);
  const userId = user?.id;

  // Al entrar con tu cuenta, trae tus ajustes guardados.
  useEffect(() => {
    if (loading || !userId) return;
    let vigente = true;
    leerAjustes()
      .then((guardados) => {
        if (!vigente) return;
        if (guardados) {
          ultimos.current = guardados;
          setAjustes(guardados);
        }
        setNube("guardado");
      })
      .catch(() => vigente && setNube("error"));
    return () => {
      vigente = false;
    };
  }, [loading, userId]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const cambiar = (cambio: Partial<Ajustes>) => {
    const nuevos = { ...ultimos.current, ...cambio };
    ultimos.current = nuevos;
    setAjustes(nuevos);
    if (!userId) return;
    // Espera un momento por si sigues tocando, y guarda una sola vez.
    setNube("guardando");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      guardarAjustes(nuevos)
        .then((ok) => setNube(ok ? "guardado" : "error"))
        .catch(() => setNube("error"));
    }, 700);
  };
  const cambiarVoz = () => cambiar({ voz: !ajustes.voz });

  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      <div className="absolute -inset-10 rounded-[3.5rem] bg-accent/[0.04] blur-3xl" aria-hidden />

      {/* Marco del celular */}
      <div className="relative rounded-[2.6rem] border border-white/10 bg-[#0b0f17] p-2.5 shadow-2xl shadow-black/50">
        <div
          className="sim relative flex h-[min(640px,72svh)] min-h-[540px] flex-col overflow-hidden rounded-[2.1rem]"
          style={variablesTema(ajustes) as CSSProperties}
          role="region"
          aria-label="Simulador de la app SmartGlasses AI"
        >
          {/* Barra de estado */}
          <div
            className={`flex items-center justify-between px-6 pt-2.5 pb-1 text-[11px] font-semibold ${
              pestana === GAFAS ? "absolute inset-x-0 top-0 z-20 text-white" : ""
            }`}
          >
            <span>9:41</span>
            <span className="h-4 w-16 rounded-full bg-black" aria-hidden />
            <span aria-hidden>▂▄▆ 🔋</span>
          </div>

          {/* Pantalla de la pestaña elegida */}
          <div className="min-h-0 flex-1">
            {pestana === 0 && <PantallaEven even={even} ajustes={ajustes} cambiarVoz={cambiarVoz} gastos={gastos} />}
            {pestana === 1 && <PantallaTareas tareas={tareas} setTareas={setTareas} />}
            {pestana === 2 && <PantallaGastos gastos={gastos} setGastos={setGastos} />}
            {pestana === GAFAS && <PantallaGafas even={even} ajustes={ajustes} cambiarVoz={cambiarVoz} />}
            {pestana === 4 && <PantallaAjustes ajustes={ajustes} cambiar={cambiar} nube={userId ? nube : "demo"} />}
          </div>

          {/* Barra de pestañas de abajo */}
          <nav className="sim-nav flex shrink-0 justify-around px-1 pt-2 pb-3" aria-label="Pestañas de la app">
            {pestanas.map((p, i) => {
              const activa = i === pestana;
              return (
                <button
                  key={p.nombre}
                  type="button"
                  onClick={() => setPestana(i)}
                  aria-current={activa ? "page" : undefined}
                  className="flex min-w-0 flex-1 flex-col items-center gap-1"
                >
                  <span
                    className={`flex h-7 w-11 items-center justify-center rounded-full text-sm transition ${
                      activa ? "sim-nav-activa" : ""
                    }`}
                    aria-hidden
                  >
                    {p.icono}
                  </span>
                  <span className={`text-[10px] ${activa ? "font-semibold" : "sim-muted"}`}>{p.nombre}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
