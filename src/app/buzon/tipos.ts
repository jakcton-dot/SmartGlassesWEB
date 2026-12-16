// Tipos de idea del buzón (se comparten entre la página y el servidor).
export type TipoIdea = "funcion" | "diseno" | "falla";

export type Idea = { id: number; tipo: TipoIdea; texto: string; creada: string };

export const MAX_LETRAS = 300;

export const tiposIdea: { id: TipoIdea; nombre: string; icono: string }[] = [
  { id: "funcion", nombre: "Función nueva", icono: "✨" },
  { id: "diseno", nombre: "Diseño", icono: "🎨" },
  { id: "falla", nombre: "Algo falla", icono: "🐞" },
];
