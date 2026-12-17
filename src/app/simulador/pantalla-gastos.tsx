"use client";

import { useState, type Dispatch, type FormEvent, type SetStateAction } from "react";
import {
  categoria,
  categorias,
  dinero,
  mesada,
  porCategoria,
  totalGastado,
  type BuscarCategoria,
  type Gasto,
} from "./datos";
import { BarraEncabezado, Encabezado } from "./encabezado";

// Fechas de la mesada: llega el día 1 de cada mes.
function fechasMesada() {
  const hoy = new Date();
  const inicio = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
  const proxima = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 1);
  const dias = Math.max(1, Math.round((proxima.getTime() - hoy.getTime()) / 86_400_000));
  const texto = (d: Date) => d.toLocaleDateString("es-CO", { day: "numeric", month: "short" }).replace(".", "");
  return { desde: texto(inicio).toUpperCase(), proxima: texto(proxima), dias };
}

// Pestaña "Gastos": cuánto te queda de la mesada y en qué se va (como ExpensesScreen.kt).
export default function PantallaGastos({
  gastos,
  setGastos,
}: {
  gastos: Gasto[];
  setGastos: Dispatch<SetStateAction<Gasto[]>>;
}) {
  const [monto, setMonto] = useState("");
  const [lugar, setLugar] = useState("");
  const [cat, setCat] = useState("Comida");

  const gastado = totalGastado(gastos);
  const queda = mesada - gastado;
  const { desde, proxima, dias } = fechasMesada();
  const porDia = Math.max(0, Math.floor(queda / dias / 100) * 100);
  const grupos = porCategoria(gastos);
  const mayor = grupos[0]?.total ?? 1;

  const agregar = (e: FormEvent) => {
    e.preventDefault();
    const n = Number(monto.replace(/\D/g, ""));
    if (!n) return;
    setGastos((gs) => [{ id: Date.now(), monto: n, lugar: lugar.trim() || cat, categoria: cat }, ...gs]);
    setMonto("");
    setLugar("");
  };

  return (
    <div className="sim-scroll sim-fondo flex h-full flex-col overflow-y-auto px-3 pt-2 pb-4">
      <Encabezado
        antetitulo={`TE QUEDA · DESDE ${desde}`}
        titulo={dinero(queda)}
        subtitulo={`de ${dinero(mesada)} · gastado ${dinero(gastado)}`}
      >
        <BarraEncabezado avance={gastado / mesada} alerta={queda < 0} />
      </Encabezado>

      <p className="sim-muted mt-2.5 mb-3 px-1 text-[11px] leading-snug" suppressHydrationWarning>
        Puedes gastar unos <span className="sim-primary-text font-semibold">{dinero(porDia)}</span> por día hasta tu
        próxima mesada ({proxima}).
      </p>

      {/* Agregar un gasto a mano */}
      <form onSubmit={agregar} className="sim-card mb-3 flex flex-col gap-2 p-3">
        <div className="flex gap-2">
          <input
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            inputMode="numeric"
            placeholder="$ Cuánto"
            aria-label="Cuánto gastaste"
            maxLength={9}
            className="sim-input w-24 px-2.5 py-1.5 text-sm"
          />
          <input
            value={lugar}
            onChange={(e) => setLugar(e.target.value)}
            placeholder="En qué / dónde"
            aria-label="En qué o dónde"
            maxLength={40}
            className="sim-input min-w-0 flex-1 px-2.5 py-1.5 text-sm"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <div className="sim-scroll flex flex-1 gap-1 overflow-x-auto">
            {categorias.map((c) => (
              <button
                key={c.nombre}
                type="button"
                aria-pressed={cat === c.nombre}
                onClick={() => setCat(c.nombre)}
                className="sim-chip shrink-0 px-2 py-0.5 text-[11px]"
              >
                {c.icono} {c.nombre}
              </button>
            ))}
          </div>
          <button
            type="submit"
            disabled={!Number(monto.replace(/\D/g, ""))}
            className="sim-btn shrink-0 px-3 py-1 text-xs font-semibold disabled:opacity-40"
          >
            Agregar
          </button>
        </div>
      </form>

      {/* En qué se va */}
      {grupos.length > 0 && (
        <section className="sim-card mb-3 p-3">
          <p className="sim-primary-text mb-2 text-[11px] font-bold tracking-wide">EN QUÉ SE VA</p>
          <ul className="flex flex-col gap-2">
            {grupos.map((g) => (
              <li key={g.categoria}>
                <div className="mb-1 flex text-xs">
                  <span>
                    {g.icono} {g.categoria}
                  </span>
                  <span className="sim-muted ml-auto">{dinero(g.total)}</span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--s-surface-variant)]">
                  <div
                    className="h-full rounded-full transition-[width] duration-500"
                    style={{ width: `${(g.total / mayor) * 100}%`, background: g.color }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Tus gastos */}
      <p className="sim-primary-text mb-1.5 px-1 text-[11px] font-bold tracking-wide">TUS GASTOS</p>
      {gastos.length === 0 ? (
        <p className="sim-muted px-1 text-xs leading-snug">
          Aún no hay gastos. Agrégalos arriba o dile a Even: «gasté 12 mil en empanadas».
        </p>
      ) : (
        <ul className="flex flex-col gap-1.5">
          {gastos.map((g) => {
            const c = categoria(g.categoria);
            return (
              <li key={g.id} className="sim-card flex items-center gap-2.5 px-3 py-2">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm"
                  style={{ background: `color-mix(in srgb, ${c.color} 22%, transparent)` }}
                  aria-hidden
                >
                  {c.icono}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm">{g.lugar}</span>
                  <span className="sim-muted block text-[11px]">{c.nombre}</span>
                </span>
                <span className="text-sm font-semibold">-{dinero(g.monto)}</span>
                <button
                  type="button"
                  onClick={() => setGastos((gs) => gs.filter((x) => x.id !== g.id))}
                  aria-label={`Borrar «${g.lugar}»`}
                  className="sim-muted px-1 text-xs"
                >
                  ✕
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

// Gráfico de pastel dibujado a mano (como PieChart en Charts.kt).
export function GraficoPastel({
  gastos,
  buscar,
  grande = false,
}: {
  gastos: { monto: number; categoria: string }[];
  buscar?: BuscarCategoria;
  grande?: boolean;
}) {
  const grupos = porCategoria(gastos, buscar);
  const total = totalGastado(gastos) || 1;
  // Cada categoría ocupa una tajada: desde donde terminó la anterior hasta su parte del total.
  const partes = grupos.map((g, i) => {
    const antes = grupos.slice(0, i).reduce((s, x) => s + x.total, 0);
    return `${g.color} ${(antes / total) * 360}deg ${((antes + g.total) / total) * 360}deg`;
  });
  return (
    <div className="mt-2 flex items-center gap-3">
      <div
        role="img"
        aria-label={`Gráfico de pastel: ${grupos.map((g) => `${g.categoria} ${dinero(g.total)}`).join(", ")}`}
        className={`${grande ? "h-32 w-32" : "h-20 w-20"} shrink-0 rounded-full`}
        style={{ background: `conic-gradient(${partes.join(", ")})` }}
      />
      <ul className={`flex min-w-0 flex-col gap-0.5 ${grande ? "flex-1 gap-1.5 text-sm" : "text-[11px]"}`}>
        {grupos.map((g) => (
          <li key={g.categoria} className="flex items-center gap-1.5">
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: g.color }} aria-hidden />
            <span className="truncate">{g.categoria}</span>
            <span className="sim-muted ml-auto pl-2">{Math.round((g.total / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
