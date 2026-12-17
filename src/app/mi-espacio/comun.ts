import { useSyncExternalStore } from "react";
import type { NombreIcono } from "./icono";

// Cosas que comparten las pestañas de "Mi espacio".

// Las mismas categorías de la app (DEFAULT_CATEGORIES en ExpenseStore.kt), con sus colores.
// Los íconos son los de categoryIcons en AppIcons.kt.
export type CategoriaApp = { nombre: string; icono: NombreIcono; color: string };

export const categoriasApp: CategoriaApp[] = [
  { nombre: "Comida", icono: "comida", color: "#FF8A65" },
  { nombre: "Salidas", icono: "salidas", color: "#BA68C8" },
  { nombre: "Transporte", icono: "transporte", color: "#4FC3F7" },
  { nombre: "Tecnología", icono: "tecnologia", color: "#7986CB" },
  { nombre: "Ropa", icono: "ropa", color: "#F06292" },
  { nombre: "Colegio", icono: "colegio", color: "#FFD54F" },
  { nombre: "Suscripciones", icono: "suscripciones", color: "#4DB6AC" },
  { nombre: "Regalos", icono: "regalos", color: "#E57373" },
  { nombre: "Otros", icono: "etiqueta", color: "#9E9E9E" },
];

const INGRESO: CategoriaApp = { nombre: "Ingreso", icono: "ingreso", color: "#81C784" };
// Si en la app creaste una categoría propia, se le da uno de estos colores (como EXTRA_COLORS).
const EXTRA = ["#81C784", "#FFB74D", "#64B5F6", "#A1887F", "#90A4AE", "#AED581", "#CE93D8"];

/** Ícono y color de una categoría, también de las que creaste en la app. */
export function categoriaApp(nombre: string): CategoriaApp {
  if (nombre === "Ingreso") return INGRESO;
  const fija = categoriasApp.find((c) => c.nombre.toLowerCase() === nombre.toLowerCase());
  if (fija) return fija;
  const n = [...nombre].reduce((s, l) => s + l.charCodeAt(0), 0);
  return { nombre, icono: "etiqueta", color: EXTRA[n % EXTRA.length] };
}

/** Fecha de hoy en tu computador, AAAA-MM-DD. */
export const fechaLocal = (d = new Date()) => d.toLocaleDateString("en-CA");

export const sumarDias = (fecha: string, dias: number) => {
  const d = new Date(fecha + "T12:00:00");
  d.setDate(d.getDate() + dias);
  return fechaLocal(d);
};

/** "mar, 16 dic" */
export const fechaCorta = (f: string) =>
  new Date(f + "T12:00:00")
    .toLocaleDateString("es-CO", { weekday: "short", day: "numeric", month: "short" })
    .replace(/\./g, "");

// La fecha de hoy solo se sabe en tu navegador (el servidor puede estar en otra zona horaria).
// Mientras carga es null; así la página no muestra un "Hoy" equivocado.
const nada = () => () => {};
export function useHoy(): string | null {
  return useSyncExternalStore(nada, fechaLocal, () => null);
}

export const nuevoId = () => crypto.randomUUID();
