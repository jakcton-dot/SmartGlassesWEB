"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition, type CSSProperties } from "react";
import type { Conversacion, Gasto, Tarea } from "@/lib/datos";
import AgenteVoz from "../agente-voz";
import Buzon from "../buzon/buzon";
import Logo from "../logo";
import { guardarAjustes } from "../simulador/acciones";
import { ajustesIniciales, dinero, variablesTema, type Ajustes } from "../simulador/datos";
import { ChipEncabezado, Encabezado } from "../simulador/encabezado";
import PantallaAjustes from "../simulador/pantalla-ajustes";
import type { Nube } from "../simulador/simulador";
import { misDatos, type EstadoApp } from "./acciones";
import { useHoy } from "./comun";
import PestanaConversaciones from "./conversaciones";
import { Icono, IconoEnCirculo } from "./icono";
import PestanaGastos, { resumenMes } from "./gastos";
import PestanaTareas from "./tareas";

// "Mi espacio": lo mismo que tienes en la app, con su diseño.
// Los colores salen de tus ajustes guardados (los mismos del simulador).

const pestanas = [
  { id: "tareas", nombre: "Tareas", icono: "tareas" },
  { id: "gastos", nombre: "Gastos", icono: "gastos" },
  { id: "conversaciones", nombre: "Conversaciones", icono: "conversaciones" },
  { id: "ajustes", nombre: "Ajustes", icono: "ajustes" },
  { id: "ideas", nombre: "Ideas", icono: "ideas" },
] as const;
type Pestana = (typeof pestanas)[number]["id"];

const hace = (iso: string) => {
  const min = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (min < 1) return "hace un momento";
  if (min < 60) return `hace ${min} min`;
  const h = Math.round(min / 60);
  if (h < 24) return `hace ${h} h`;
  return new Date(iso).toLocaleDateString("es-CO", { day: "numeric", month: "short" }).replace(".", "");
};

export default function Espacio({
  nombre,
  tareasIniciales,
  gastosIniciales,
  conversacionesIniciales,
  ajustesGuardados,
  appInicial,
}: {
  nombre: string | null;
  tareasIniciales: Tarea[];
  gastosIniciales: Gasto[];
  conversacionesIniciales: Conversacion[];
  ajustesGuardados: Ajustes | null;
  appInicial: EstadoApp;
}) {
  const hoy = useHoy();
  const [pestana, setPestana] = useState<Pestana>("tareas");
  const [tareas, setTareas] = useState(tareasIniciales);
  const [gastos, setGastos] = useState(gastosIniciales);
  const [conversaciones, setConversaciones] = useState(conversacionesIniciales);
  const [app, setApp] = useState(appInicial);
  const [aviso, setAviso] = useState<string | null>(null);
  const [trayendo, empezar] = useTransition();

  // ---- Ajustes: se ven al instante y se guardan en tu cuenta (como en el simulador) ----
  const [ajustes, setAjustes] = useState<Ajustes>(ajustesGuardados ?? ajustesIniciales);
  const [nube, setNube] = useState<Nube>("guardado");
  const ultimos = useRef<Ajustes>(ajustesGuardados ?? ajustesIniciales);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const cambiar = (cambio: Partial<Ajustes>) => {
    const nuevos = { ...ultimos.current, ...cambio };
    ultimos.current = nuevos;
    setAjustes(nuevos);
    setNube("guardando");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      guardarAjustes(nuevos)
        .then((ok) => setNube(ok ? "guardado" : "error"))
        .catch(() => setNube("error"));
    }, 700);
  };

  const avisar = (texto: string) => {
    setAviso(texto);
    window.setTimeout(() => setAviso(null), 2200);
  };

  const traer = () =>
    empezar(async () => {
      try {
        const d = await misDatos();
        setTareas(d.tareas);
        setGastos(d.gastos);
        setConversaciones(d.conversaciones);
        setApp(d.app);
        avisar("Al día con la app");
      } catch {
        avisar("No se pudo actualizar");
      }
    });

  const pendientes = tareas.filter((t) => !t.hecha).length;
  const mes = hoy ? resumenMes(gastos, hoy) : null;
  const resumen = [
    pendientes === 0 ? "Todo al día" : pendientes === 1 ? "1 tarea pendiente" : `${pendientes} tareas pendientes`,
    mes && (mes.entro > 0 ? `te quedan ${dinero(mes.queda)}` : `llevas ${dinero(mes.gastado)} gastados este mes`),
  ]
    .filter(Boolean)
    .join(" · ");
  const fechaHoy = hoy
    ? new Date(hoy + "T12:00:00").toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" }).toUpperCase()
    : " ";

  return (
    <div className="mi-espacio sim-fondo flex min-h-svh flex-col" style={variablesTema(ajustes) as CSSProperties}>
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 pt-5 pb-28 md:px-6 md:pb-10">
        {/* Arriba: logo y Mi cuenta */}
        <header className="flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2 text-base font-semibold tracking-tight whitespace-nowrap sm:gap-2.5 sm:text-lg">
            <Logo tam={30} decorativo />
            <span>
              SmartGlasses <span className="sim-primary-text font-normal">AI</span>
            </span>
          </Link>
          <Link href="/mi-cuenta" className="sim-outline-btn shrink-0 px-4 py-1.5 text-sm font-medium whitespace-nowrap">
            Mi cuenta
          </Link>
        </header>

        {/* Saludo con degradado (HeroBanner) */}
        <div className="mt-5">
          <Encabezado antetitulo={fechaHoy} titulo={nombre ? `¡Hola, ${nombre}!` : "¡Hola!"} subtitulo={resumen}>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <ChipEncabezado onClick={traer} etiqueta="Traer lo último de la app">
                <span className="flex items-center gap-1">
                  <Icono nombre="sincronizar" tam={13} className={trayendo ? "animate-spin" : ""} />
                  {trayendo ? "Trayendo…" : "Traer lo último de la app"}
                </span>
              </ChipEncabezado>
              <span className="flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] text-white">
                <Icono nombre="celular" tam={13} />
                {app.conectado ? "Sincronizado con la app" : "App sin conectar"}
              </span>
              {aviso && (
                <span role="status" className="px-1 text-[11px] font-semibold text-white">
                  {aviso}
                </span>
              )}
            </div>
          </Encabezado>
        </div>

        {/* Pestañas (en computador van aquí; en el celular, abajo como en la app) */}
        <nav className="sim-nav mt-4 hidden rounded-full p-1 md:flex" aria-label="Secciones de Mi espacio">
          {pestanas.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPestana(p.id)}
              aria-current={pestana === p.id ? "page" : undefined}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm transition ${pestana === p.id ? "sim-nav-activa font-semibold" : "sim-muted hover:text-[var(--s-on-surface)]"}`}
            >
              <Icono nombre={p.icono} tam={18} />
              {p.nombre}
            </button>
          ))}
        </nav>

        <div className="mt-4 flex-1">
          {pestana === "tareas" && <PestanaTareas tareas={tareas} setTareas={setTareas} />}
          {pestana === "gastos" && <PestanaGastos gastos={gastos} setGastos={setGastos} />}
          {pestana === "conversaciones" && (
            <PestanaConversaciones conversaciones={conversaciones} setConversaciones={setConversaciones} />
          )}
          {pestana === "ajustes" && (
            <div className="flex flex-col gap-3">
              <TarjetaApp app={app} />
              <div className="mi-espacio-ajustes">
                <PantallaAjustes ajustes={ajustes} cambiar={cambiar} nube={nube} />
              </div>
            </div>
          )}
          {pestana === "ideas" && (
            <div className="flex flex-col gap-3">
              <Encabezado compacto titulo="Buzón de ideas" subtitulo="¿Qué le falta a Even? Cuéntanos y la hacemos crecer." />
              <Buzon />
            </div>
          )}
        </div>

        <footer className="sim-muted mt-10 text-center text-sm">Hecho en NEXT</footer>
      </div>

      {/* Barra de pestañas de abajo (celular), como en la app */}
      <nav
        className="sim-nav fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-[var(--s-outline-variant)] px-1 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
        aria-label="Secciones de Mi espacio"
      >
        {pestanas.map((p) => {
          const activa = pestana === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPestana(p.id);
                window.scrollTo({ top: 0 });
              }}
              aria-current={activa ? "page" : undefined}
              className="flex min-w-0 flex-1 flex-col items-center gap-1"
            >
              <span className={`flex h-8 w-14 items-center justify-center rounded-full transition ${activa ? "sim-nav-activa" : "sim-muted"}`} aria-hidden>
                <Icono nombre={p.icono} tam={22} />
              </span>
              <span className={`text-[11px] ${activa ? "font-semibold" : "sim-muted"}`}>{p.nombre}</span>
            </button>
          );
        })}
      </nav>

      {/* Even (ElevenLabs): en celular va encima de la barra de pestañas */}
      <AgenteVoz className="agente-voz-alto" />
    </div>
  );
}

// ¿Tu celular está conectado? (Ajustes → Cuenta en la app)
function TarjetaApp({ app }: { app: EstadoApp }) {
  return (
    <section className="sim-card flex items-start gap-3 p-4">
      <IconoEnCirculo nombre="celular" color="var(--s-primary)" tam={40} />
      <div className="min-w-0 flex-1">
        <p className="sim-primary-text text-[11px] font-bold tracking-wide">APP CONECTADA</p>
        {app.conectado ? (
          <>
            <p className="mt-0.5 text-sm font-semibold">Tu celular está conectado</p>
            <p className="sim-muted text-xs" suppressHydrationWarning>
              {app.ultimo ? `Última sincronización: ${hace(app.ultimo)}` : "Todavía no se ha sincronizado"}. Se sincroniza sola cada minuto
              mientras la app está abierta.
            </p>
          </>
        ) : (
          <>
            <p className="mt-0.5 text-sm font-semibold">Aún no conectas la app</p>
            <p className="sim-muted text-xs">
              En tu celular abre SmartGlasses AI → Ajustes → Cuenta → «Iniciar sesión con Google».
            </p>
          </>
        )}
      </div>
    </section>
  );
}
