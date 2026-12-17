"use client";

import { useMemo, useState, useTransition, type FormEvent } from "react";
import type { Gasto, Tarea } from "@/lib/datos";
import { guardarGastoWeb, guardarTareaWeb, misDatos } from "./acciones";

// Tus tareas y gastos: los mismos que ves en la app de Android.
// Lo que cambias aquí llega a la app la próxima vez que se sincroniza (y al revés).

const hoy = () => new Date().toLocaleDateString("en-CA"); // AAAA-MM-DD en tu hora
const nuevoId = () => crypto.randomUUID();
const pesos = (n: number) => "$" + n.toLocaleString("es-CO");
const fechaCorta = (f: string) =>
  new Date(f + "T12:00:00").toLocaleDateString("es-CO", { weekday: "short", day: "numeric", month: "short" }).replace(/\./g, "");

const tarjeta = "rounded-3xl border border-border bg-card/40 p-6 md:p-8";
const campo =
  "w-full rounded-xl border border-border bg-background/60 px-3.5 py-2.5 text-sm outline-none transition placeholder:text-muted/70 focus:border-accent";
const botonChico =
  "rounded-full border border-border px-3 py-1 text-xs text-muted transition hover:border-muted hover:text-foreground";

export default function Panel({ tareasIniciales, gastosIniciales }: { tareasIniciales: Tarea[]; gastosIniciales: Gasto[] }) {
  const [vista, setVista] = useState<"tareas" | "gastos">("tareas");
  const [tareas, setTareas] = useState(tareasIniciales);
  const [gastos, setGastos] = useState(gastosIniciales);
  const [aviso, setAviso] = useState<string | null>(null);
  const [actualizando, empezar] = useTransition();

  const recargar = () =>
    empezar(async () => {
      const d = await misDatos();
      setTareas(d.tareas);
      setGastos(d.gastos);
      setAviso("Datos actualizados");
      setTimeout(() => setAviso(null), 2000);
    });

  const copiar = async (texto: string) => {
    try {
      await navigator.clipboard.writeText(texto);
      setAviso("Copiado");
    } catch {
      setAviso("No se pudo copiar");
    }
    setTimeout(() => setAviso(null), 1800);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex rounded-full border border-border p-1" role="tablist">
          {(["tareas", "gastos"] as const).map((v) => (
            <button
              key={v}
              role="tab"
              aria-selected={vista === v}
              onClick={() => setVista(v)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                vista === v ? "bg-accent text-night" : "text-muted hover:text-foreground"
              }`}
            >
              {v === "tareas" ? `Tareas · ${tareas.filter((t) => !t.hecha).length}` : `Gastos · ${gastos.length}`}
            </button>
          ))}
        </div>
        <button onClick={recargar} disabled={actualizando} className={botonChico}>
          {actualizando ? "Actualizando…" : "Traer lo último de la app"}
        </button>
        {aviso && <span className="text-sm text-accent">{aviso}</span>}
      </div>

      {vista === "tareas" ? (
        <Tareas tareas={tareas} setTareas={setTareas} copiar={copiar} />
      ) : (
        <Gastos gastos={gastos} setGastos={setGastos} copiar={copiar} />
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Tareas

function Tareas({
  tareas,
  setTareas,
  copiar,
}: {
  tareas: Tarea[];
  setTareas: (f: (l: Tarea[]) => Tarea[]) => void;
  copiar: (t: string) => void;
}) {
  const [titulo, setTitulo] = useState("");
  const [fecha, setFecha] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [, empezar] = useTransition();

  const pendientes = useMemo(
    () => tareas.filter((t) => !t.hecha).sort((a, b) => (a.fecha ?? "9999").localeCompare(b.fecha ?? "9999")),
    [tareas],
  );
  const hechas = useMemo(() => tareas.filter((t) => t.hecha), [tareas]);

  const guardar = (t: Partial<Tarea> & { id: string }, optimista?: Tarea) =>
    empezar(async () => {
      setError(null);
      if (optimista) setTareas((l) => [optimista, ...l.filter((x) => x.id !== optimista.id)]);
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
    const t: Tarea = {
      id: nuevoId(),
      titulo: limpio.charAt(0).toUpperCase() + limpio.slice(1),
      notas: "",
      fecha: fecha || null,
      hecha: false,
      hecha_en: null,
      creada: ahora,
      actualizada: ahora,
      borrada: false,
    };
    setTitulo("");
    setFecha("");
    guardar(t, t);
  };

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={agregar} className={`${tarjeta} flex flex-col gap-3 md:flex-row md:items-center`}>
        <input
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          maxLength={300}
          placeholder="Nueva tarea (por ejemplo: entregar el taller de física)"
          className={campo}
        />
        <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className={`${campo} md:w-44`} />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-night transition hover:bg-accent-soft"
        >
          Agregar
        </button>
      </form>
      {error && <p className="text-sm text-red-400">{error}</p>}

      <section className={tarjeta}>
        <h2 className="mb-4 text-lg font-medium">Pendientes</h2>
        {pendientes.length === 0 ? (
          <p className="text-muted">No tienes tareas pendientes. ¡Bien!</p>
        ) : (
          <ul className="flex flex-col divide-y divide-border">
            {pendientes.map((t) => (
              <FilaTarea key={t.id} t={t} guardar={guardar} copiar={copiar} />
            ))}
          </ul>
        )}
      </section>

      {hechas.length > 0 && (
        <section className={tarjeta}>
          <h2 className="mb-4 text-lg font-medium text-muted">Completadas · {hechas.length}</h2>
          <ul className="flex flex-col divide-y divide-border">
            {hechas.map((t) => (
              <FilaTarea key={t.id} t={t} guardar={guardar} copiar={copiar} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function FilaTarea({
  t,
  guardar,
  copiar,
}: {
  t: Tarea;
  guardar: (t: Partial<Tarea> & { id: string }, optimista?: Tarea) => void;
  copiar: (texto: string) => void;
}) {
  const [editando, setEditando] = useState(false);
  const [titulo, setTitulo] = useState(t.titulo);
  const [notas, setNotas] = useState(t.notas);
  const [fecha, setFecha] = useState(t.fecha ?? "");
  const vencida = !t.hecha && t.fecha !== null && t.fecha < hoy();

  if (editando)
    return (
      <li className="flex flex-col gap-3 py-4">
        <input value={titulo} onChange={(e) => setTitulo(e.target.value)} maxLength={300} className={campo} />
        <textarea
          value={notas}
          onChange={(e) => setNotas(e.target.value)}
          maxLength={5000}
          rows={4}
          placeholder="Notas"
          className={campo}
        />
        <div className="flex flex-wrap items-center gap-2">
          <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className={`${campo} w-44`} />
          <button
            onClick={() => {
              guardar({ ...t, titulo, notas, fecha: fecha || null }, { ...t, titulo, notas, fecha: fecha || null });
              setEditando(false);
            }}
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-night"
          >
            Guardar
          </button>
          <button onClick={() => setEditando(false)} className={botonChico}>
            Cancelar
          </button>
        </div>
      </li>
    );

  return (
    <li className="flex flex-wrap items-start gap-x-3 gap-y-2 py-3.5">
      <button
        aria-label={t.hecha ? "Marcar como pendiente" : "Marcar como hecha"}
        onClick={() => guardar({ ...t, hecha: !t.hecha }, { ...t, hecha: !t.hecha })}
        className={`mt-0.5 h-5 w-5 shrink-0 rounded-full border transition ${
          t.hecha ? "border-accent bg-accent" : "border-muted hover:border-accent"
        }`}
      />
      <div className="min-w-0 flex-1 basis-[calc(100%-2rem)] sm:basis-0">
        <p className={`leading-snug ${t.hecha ? "text-muted line-through" : ""}`}>{t.titulo}</p>
        {t.notas && <p className="mt-1 line-clamp-2 text-sm whitespace-pre-line text-muted">{t.notas}</p>}
        {t.fecha && (
          <p className={`mt-1 text-xs ${vencida ? "text-red-400" : "text-accent"}`}>
            {vencida ? "Venció · " : ""}
            {fechaCorta(t.fecha)}
          </p>
        )}
      </div>
      <div className="ml-8 flex shrink-0 gap-1.5 sm:ml-0">
        <button onClick={() => copiar([t.titulo, t.notas].filter(Boolean).join("\n"))} className={botonChico}>
          Copiar
        </button>
        <button onClick={() => setEditando(true)} className={botonChico}>
          Editar
        </button>
        <button onClick={() => guardar({ ...t, borrada: true })} className={botonChico} aria-label="Borrar tarea">
          Borrar
        </button>
      </div>
    </li>
  );
}

// ---------------------------------------------------------------- Gastos

const CATEGORIAS = ["Comida", "Transporte", "Salidas", "Compras", "Estudio", "Salud", "Otros"];

function Gastos({
  gastos,
  setGastos,
  copiar,
}: {
  gastos: Gasto[];
  setGastos: (f: (l: Gasto[]) => Gasto[]) => void;
  copiar: (t: string) => void;
}) {
  const [monto, setMonto] = useState("");
  const [lugar, setLugar] = useState("");
  const [categoria, setCategoria] = useState("Comida");
  const [fecha, setFecha] = useState(hoy());
  const [ingreso, setIngreso] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [, empezar] = useTransition();

  const mes = hoy().slice(0, 7);
  const delMes = gastos.filter((g) => g.fecha.startsWith(mes));
  const gastado = delMes.filter((g) => !g.ingreso).reduce((s, g) => s + g.monto, 0);
  const entro = delMes.filter((g) => g.ingreso).reduce((s, g) => s + g.monto, 0);
  const categorias = Array.from(new Set([...CATEGORIAS, ...gastos.filter((g) => !g.ingreso).map((g) => g.categoria)]));

  const guardar = (g: Partial<Gasto> & { id: string }, optimista?: Gasto) =>
    empezar(async () => {
      setError(null);
      if (optimista) setGastos((l) => [optimista, ...l.filter((x) => x.id !== optimista.id)].sort(porFecha));
      const r = await guardarGastoWeb(g);
      if (r.gasto) {
        const nuevo = r.gasto;
        setGastos((l) => (nuevo.borrada ? l.filter((x) => x.id !== nuevo.id) : l.map((x) => (x.id === nuevo.id ? nuevo : x))));
      } else setError(r.error ?? "No se pudo guardar.");
    });

  const agregar = (e: FormEvent) => {
    e.preventDefault();
    const n = Math.round(Number(monto.replace(/[^\d]/g, "")));
    if (!n) return setError("Escribe el monto.");
    const ahora = new Date().toISOString();
    const g: Gasto = {
      id: nuevoId(),
      monto: n,
      lugar: lugar.trim(),
      categoria: ingreso ? "Ingreso" : categoria,
      nota: "",
      fecha: fecha || hoy(),
      ingreso,
      creada: ahora,
      actualizada: ahora,
      borrada: false,
    };
    setMonto("");
    setLugar("");
    guardar(g, g);
  };

  // Agrupar por día.
  const dias = useMemo(() => {
    const m = new Map<string, Gasto[]>();
    gastos.forEach((g) => m.set(g.fecha, [...(m.get(g.fecha) ?? []), g]));
    return Array.from(m.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [gastos]);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-4">
        <div className={tarjeta}>
          <p className="text-sm text-muted">Gastado este mes</p>
          <p className="mt-1 text-2xl font-semibold">{pesos(gastado)}</p>
        </div>
        <div className={tarjeta}>
          <p className="text-sm text-muted">Ingresos este mes</p>
          <p className="mt-1 text-2xl font-semibold text-accent">{pesos(entro)}</p>
        </div>
      </div>

      <form onSubmit={agregar} className={`${tarjeta} grid gap-3 md:grid-cols-[1fr_1.4fr_1fr_1fr_auto]`}>
        <input
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
          inputMode="numeric"
          placeholder="Monto ($)"
          className={campo}
        />
        <input value={lugar} onChange={(e) => setLugar(e.target.value)} maxLength={120} placeholder="Dónde o qué" className={campo} />
        <select
          value={ingreso ? "Ingreso" : categoria}
          onChange={(e) => {
            const v = e.target.value;
            setIngreso(v === "Ingreso");
            if (v !== "Ingreso") setCategoria(v);
          }}
          className={campo}
        >
          {categorias.map((c) => (
            <option key={c}>{c}</option>
          ))}
          <option value="Ingreso">Ingreso (me llegó plata)</option>
        </select>
        <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className={campo} />
        <button type="submit" className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-night hover:bg-accent-soft">
          Agregar
        </button>
      </form>
      {error && <p className="text-sm text-red-400">{error}</p>}

      <section className={tarjeta}>
        {dias.length === 0 ? (
          <p className="text-muted">Todavía no hay gastos. Agrégalos aquí o díselos a Even en la app.</p>
        ) : (
          <div className="flex flex-col gap-6">
            {dias.map(([dia, lista]) => (
              <div key={dia}>
                <p className="mb-2 text-xs font-medium tracking-[0.18em] text-muted uppercase">{fechaCorta(dia)}</p>
                <ul className="flex flex-col divide-y divide-border">
                  {lista.map((g) => (
                    <FilaGasto key={g.id} g={g} categorias={categorias} guardar={guardar} copiar={copiar} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

const porFecha = (a: Gasto, b: Gasto) => b.fecha.localeCompare(a.fecha) || b.creada.localeCompare(a.creada);

function FilaGasto({
  g,
  categorias,
  guardar,
  copiar,
}: {
  g: Gasto;
  categorias: string[];
  guardar: (g: Partial<Gasto> & { id: string }, optimista?: Gasto) => void;
  copiar: (texto: string) => void;
}) {
  const [editando, setEditando] = useState(false);
  const [monto, setMonto] = useState(String(g.monto));
  const [lugar, setLugar] = useState(g.lugar);
  const [categoria, setCategoria] = useState(g.categoria);
  const [nota, setNota] = useState(g.nota);
  const [fecha, setFecha] = useState(g.fecha);

  if (editando)
    return (
      <li className="grid gap-2 py-3 md:grid-cols-[1fr_1.4fr_1fr_1fr]">
        <input value={monto} onChange={(e) => setMonto(e.target.value)} inputMode="numeric" className={campo} />
        <input value={lugar} onChange={(e) => setLugar(e.target.value)} maxLength={120} className={campo} />
        {g.ingreso ? (
          <span className="self-center text-sm text-muted">Ingreso</span>
        ) : (
          <select value={categoria} onChange={(e) => setCategoria(e.target.value)} className={campo}>
            {categorias.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        )}
        <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className={campo} />
        <input
          value={nota}
          onChange={(e) => setNota(e.target.value)}
          maxLength={500}
          placeholder="Nota"
          className={`${campo} md:col-span-3`}
        />
        <div className="flex gap-2">
          <button
            onClick={() => {
              const n = Math.round(Number(monto.replace(/[^\d]/g, "")));
              const cambio = { ...g, monto: n || g.monto, lugar, categoria, nota, fecha };
              guardar(cambio, cambio);
              setEditando(false);
            }}
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-night"
          >
            Guardar
          </button>
          <button onClick={() => setEditando(false)} className={botonChico}>
            Cancelar
          </button>
        </div>
      </li>
    );

  return (
    <li className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3">
      <div className="min-w-0 flex-1">
        <p className="truncate">{g.lugar || g.categoria}</p>
        <p className="text-xs text-muted">
          {g.categoria}
          {g.nota ? ` · ${g.nota}` : ""}
        </p>
      </div>
      <p className={`shrink-0 font-medium ${g.ingreso ? "text-accent" : ""}`}>
        {g.ingreso ? "+" : "-"}
        {pesos(g.monto)}
      </p>
      <div className="flex w-full shrink-0 justify-end gap-1.5 sm:w-auto">
        <button onClick={() => copiar(`${g.lugar || g.categoria}: ${pesos(g.monto)} (${g.fecha})`)} className={botonChico}>
          Copiar
        </button>
        <button onClick={() => setEditando(true)} className={botonChico}>
          Editar
        </button>
        <button onClick={() => guardar({ ...g, borrada: true })} className={botonChico}>
          Borrar
        </button>
      </div>
    </li>
  );
}
