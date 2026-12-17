"use client";

import { useState, useTransition, type Dispatch, type FormEvent, type SetStateAction } from "react";
import type { Gasto } from "@/lib/datos";
import { dinero } from "../simulador/datos";
import { BarraEncabezado, Encabezado } from "../simulador/encabezado";
import { GraficoPastel } from "../simulador/pantalla-gastos";
import { guardarGastoWeb } from "./acciones";
import { categoriaApp, categoriasApp, fechaCorta, fechaLocal, nuevoId, useHoy } from "./comun";

// Pestaña "Gastos": como ExpensesScreen.kt.
// Tu mesada se configura en la app y no viaja a la web; aquí "te queda" se calcula
// con lo que entró este mes (los ingresos) menos lo que gastaste.

const porFecha = (a: Gasto, b: Gasto) => b.fecha.localeCompare(a.fecha) || b.creada.localeCompare(a.creada);
const numero = (texto: string) => Math.round(Number(texto.replace(/\D/g, "")));

export function resumenMes(gastos: Gasto[], hoy: string) {
  const mes = hoy.slice(0, 7);
  const delMes = gastos.filter((g) => g.fecha.startsWith(mes));
  const gastado = delMes.filter((g) => !g.ingreso).reduce((s, g) => s + g.monto, 0);
  const entro = delMes.filter((g) => g.ingreso).reduce((s, g) => s + g.monto, 0);
  return { delMes, gastado, entro, queda: entro - gastado };
}

export default function PestanaGastos({
  gastos,
  setGastos,
}: {
  gastos: Gasto[];
  setGastos: Dispatch<SetStateAction<Gasto[]>>;
}) {
  const hoy = useHoy();
  const [monto, setMonto] = useState("");
  const [lugar, setLugar] = useState("");
  const [cat, setCat] = useState("Comida");
  const [fecha, setFecha] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [, empezar] = useTransition();

  const guardar = (g: Gasto) =>
    empezar(async () => {
      setError(null);
      setGastos((l) => (g.borrada ? l.filter((x) => x.id !== g.id) : [g, ...l.filter((x) => x.id !== g.id)].sort(porFecha)));
      const r = await guardarGastoWeb(g);
      if (r.gasto) {
        const nuevo = r.gasto;
        setGastos((l) => (nuevo.borrada ? l.filter((x) => x.id !== nuevo.id) : l.map((x) => (x.id === nuevo.id ? nuevo : x))));
      } else setError(r.error ?? "No se pudo guardar.");
    });

  const agregar = (e: FormEvent) => {
    e.preventDefault();
    const n = numero(monto);
    if (!n) return setError("Escribe cuánto fue.");
    const ingreso = cat === "Ingreso";
    const ahora = new Date().toISOString();
    guardar({
      id: nuevoId(),
      monto: n,
      lugar: lugar.trim(),
      categoria: cat,
      nota: "",
      fecha: fecha || fechaLocal(),
      ingreso,
      creada: ahora,
      actualizada: ahora,
      borrada: false,
    });
    setMonto("");
    setLugar("");
  };

  if (hoy === null) return <div className="sim-card h-40 animate-pulse" aria-hidden />;

  const { delMes, gastado, entro, queda } = resumenMes(gastos, hoy);
  const mesNombre = new Date(hoy + "T12:00:00").toLocaleDateString("es-CO", { month: "long" }).toUpperCase();
  const gastosMes = delMes.filter((g) => !g.ingreso);

  // Agrupados por día, del más nuevo al más viejo.
  const dias = new Map<string, Gasto[]>();
  [...gastos].sort(porFecha).forEach((g) => dias.set(g.fecha, [...(dias.get(g.fecha) ?? []), g]));
  const etiquetaDia = (d: string) => (d === hoy ? "Hoy" : fechaCorta(d));

  return (
    <div className="flex flex-col gap-3">
      {entro > 0 ? (
        <Encabezado
          compacto
          antetitulo={`TE QUEDA · ${mesNombre}`}
          titulo={dinero(queda)}
          subtitulo={`de ${dinero(entro)} que entraron · gastado ${dinero(gastado)}`}
        >
          <BarraEncabezado avance={gastado / entro} alerta={queda < 0} />
        </Encabezado>
      ) : (
        <Encabezado
          compacto
          antetitulo={`GASTADO · ${mesNombre}`}
          titulo={dinero(gastado)}
          subtitulo="Anota tu mesada como «Ingreso» para ver cuánto te queda"
        />
      )}

      <form onSubmit={agregar} className="sim-card flex flex-col gap-2 p-3">
        <div className="flex flex-wrap gap-2">
          <input
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            inputMode="numeric"
            placeholder="$ Cuánto"
            aria-label="Cuánto"
            maxLength={12}
            className="sim-input w-28 px-3 py-2 text-sm"
          />
          <input
            value={lugar}
            onChange={(e) => setLugar(e.target.value)}
            maxLength={120}
            placeholder={cat === "Ingreso" ? "De dónde (ej: mesada)" : "En qué / dónde"}
            aria-label="En qué o dónde"
            className="sim-input min-w-0 flex-1 px-3 py-2 text-sm"
          />
          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            aria-label="Fecha (si no es hoy)"
            className="sim-input w-full px-3 py-2 text-sm sm:w-40"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Categoría">
          {[...categoriasApp, categoriaApp("Ingreso")].map((c) => (
            <button
              key={c.nombre}
              type="button"
              aria-pressed={cat === c.nombre}
              onClick={() => setCat(c.nombre)}
              className="sim-chip px-2 py-1 text-xs"
            >
              {c.icono} {c.nombre}
            </button>
          ))}
          <button type="submit" disabled={!numero(monto)} className="sim-btn ml-auto px-4 py-1.5 text-sm font-semibold disabled:opacity-40">
            Agregar
          </button>
        </div>
      </form>
      {error && <p className="text-sm text-[var(--s-error)]">{error}</p>}

      {gastosMes.length > 0 && (
        <section className="sim-card p-4">
          <p className="sim-primary-text text-[11px] font-bold tracking-wide">EN QUÉ SE VA · {mesNombre}</p>
          <GraficoPastel gastos={gastosMes} buscar={categoriaApp} grande />
        </section>
      )}

      <p className="sim-primary-text mt-1 px-1 text-[11px] font-bold tracking-wide">TUS GASTOS</p>
      {dias.size === 0 ? (
        <p className="sim-card sim-muted px-4 py-6 text-center text-sm">
          Aún no hay gastos. Agrégalos arriba o dile a Even en la app: «gasté 12 mil en empanadas».
        </p>
      ) : (
        [...dias.entries()].map(([dia, lista]) => {
          const totalDia = lista.filter((g) => !g.ingreso).reduce((s, g) => s + g.monto, 0);
          return (
            <section key={dia}>
              <p className="sim-muted mb-1.5 flex px-1 text-[11px] font-semibold tracking-wide uppercase">
                <span>{etiquetaDia(dia)}</span>
                {totalDia > 0 && <span className="ml-auto">-{dinero(totalDia)}</span>}
              </p>
              <ul className="flex flex-col gap-1.5">
                {lista.map((g) => (
                  <FilaGasto key={g.id} g={g} guardar={guardar} />
                ))}
              </ul>
            </section>
          );
        })
      )}
    </div>
  );
}

function FilaGasto({ g, guardar }: { g: Gasto; guardar: (g: Gasto) => void }) {
  const [editando, setEditando] = useState(false);
  const [monto, setMonto] = useState(String(g.monto));
  const [lugar, setLugar] = useState(g.lugar);
  const [categoria, setCategoria] = useState(g.categoria);
  const [nota, setNota] = useState(g.nota);
  const [fecha, setFecha] = useState(g.fecha);
  const c = categoriaApp(g.categoria);
  // Si en la app usas una categoría propia, también aparece para elegir.
  const opciones = categoriasApp.some((x) => x.nombre === g.categoria) ? categoriasApp : [...categoriasApp, c];

  if (editando)
    return (
      <li className="sim-card flex flex-col gap-2 p-3">
        <div className="flex flex-wrap gap-2">
          <input value={monto} onChange={(e) => setMonto(e.target.value)} inputMode="numeric" aria-label="Monto" className="sim-input w-28 px-3 py-1.5 text-sm" />
          <input value={lugar} onChange={(e) => setLugar(e.target.value)} maxLength={120} aria-label="En qué o dónde" className="sim-input min-w-0 flex-1 px-3 py-1.5 text-sm" />
        </div>
        <div className="flex flex-wrap gap-2">
          {!g.ingreso && (
            <select value={categoria} onChange={(e) => setCategoria(e.target.value)} aria-label="Categoría" className="sim-input px-2 py-1.5 text-sm">
              {opciones.map((o) => (
                <option key={o.nombre} value={o.nombre}>
                  {o.icono} {o.nombre}
                </option>
              ))}
            </select>
          )}
          <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} aria-label="Fecha" className="sim-input px-3 py-1.5 text-sm" />
          <input value={nota} onChange={(e) => setNota(e.target.value)} maxLength={500} placeholder="Nota" aria-label="Nota" className="sim-input min-w-0 flex-1 px-3 py-1.5 text-sm" />
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => {
              guardar({ ...g, monto: numero(monto) || g.monto, lugar: lugar.trim(), categoria, nota, fecha: fecha || g.fecha });
              setEditando(false);
            }}
            className="sim-btn px-4 py-1.5 text-sm font-semibold"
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
    <li className="sim-card flex items-center gap-3 px-3 py-2">
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base"
        style={{ background: `color-mix(in srgb, ${c.color} 22%, transparent)` }}
        aria-hidden
      >
        {c.icono}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm">{g.lugar || c.nombre}</span>
        <span className="sim-muted block truncate text-[11px]">
          {c.nombre}
          {g.nota ? ` · ${g.nota}` : ""}
        </span>
      </span>
      <span className={`shrink-0 text-sm font-semibold ${g.ingreso ? "text-[#81C784]" : ""}`}>
        {g.ingreso ? "+" : "-"}
        {dinero(g.monto)}
      </span>
      <span className="flex shrink-0">
        <button type="button" onClick={() => setEditando(true)} aria-label={`Editar «${g.lugar || c.nombre}»`} className="sim-muted rounded-full px-1.5 py-1 text-sm hover:bg-[var(--s-surface-variant)]">
          ✎
        </button>
        <button type="button" onClick={() => guardar({ ...g, borrada: true })} aria-label={`Borrar «${g.lugar || c.nombre}»`} className="sim-muted rounded-full px-1.5 py-1 text-sm hover:bg-[var(--s-surface-variant)]">
          ✕
        </button>
      </span>
    </li>
  );
}
