// Datos del simulador de la app de Even.
// Los colores y textos salen de la app de Android (AppSettings.kt y ui/theme/Theme.kt).

export type Tema = "claro" | "oscuro" | "negro";
export type ColorApp = "turquesa" | "azul" | "morado" | "naranja" | "rosa";
export type ColorGafas = "verde" | "cian" | "blanco" | "ambar";
export type TamGafas = "pequeno" | "mediano" | "grande";
export type PosGafas = "arriba" | "centro" | "abajo";

export type Ajustes = {
  tema: Tema;
  color: ColorApp;
  gafasColor: ColorGafas;
  gafasTam: TamGafas;
  gafasPos: PosGafas;
  voz: boolean; // true = "Voz + texto", false = "Solo texto"
};

export const ajustesIniciales: Ajustes = {
  tema: "oscuro",
  color: "turquesa",
  gafasColor: "verde",
  gafasTam: "mediano",
  gafasPos: "centro",
  voz: true,
};

export const temas: { id: Tema; nombre: string }[] = [
  { id: "claro", nombre: "Claro" },
  { id: "oscuro", nombre: "Oscuro" },
  { id: "negro", nombre: "Negro (AMOLED)" },
];

// Color principal: uno para fondo oscuro y otro para fondo claro.
export const coloresApp: { id: ColorApp; nombre: string; oscuro: string; claro: string }[] = [
  { id: "turquesa", nombre: "Turquesa", oscuro: "#66E3D1", claro: "#00796B" },
  { id: "azul", nombre: "Azul", oscuro: "#8AB4FF", claro: "#1A5FD0" },
  { id: "morado", nombre: "Morado", oscuro: "#C6A8FF", claro: "#6B3FC9" },
  { id: "naranja", nombre: "Naranja", oscuro: "#FFB86B", claro: "#B8560B" },
  { id: "rosa", nombre: "Rosa", oscuro: "#FF9CC2", claro: "#B0306A" },
];

export const coloresGafas: { id: ColorGafas; nombre: string; color: string }[] = [
  { id: "verde", nombre: "Verde", color: "#4DFF88" },
  { id: "cian", nombre: "Cian", color: "#5CF2FF" },
  { id: "blanco", nombre: "Blanco", color: "#F4F8FF" },
  { id: "ambar", nombre: "Ámbar", color: "#FFC857" },
];

export const tamGafas: { id: TamGafas; nombre: string; px: number }[] = [
  { id: "pequeno", nombre: "A-", px: 14 },
  { id: "mediano", nombre: "A", px: 17 },
  { id: "grande", nombre: "A+", px: 21 },
];

export const posGafas: { id: PosGafas; nombre: string }[] = [
  { id: "arriba", nombre: "Arriba" },
  { id: "centro", nombre: "Centro" },
  { id: "abajo", nombre: "Abajo" },
];

// Colores de cada tema, igual que en Theme.kt.
const paletas: Record<Tema, Record<string, string>> = {
  oscuro: {
    bg: "#091525",
    onBg: "#F1F7FF",
    surface: "#14253A",
    onSurface: "#F1F7FF",
    surfaceVariant: "#1C3049",
    onSurfaceVariant: "#B4C7D7",
    container: "#0F1D2F",
    outline: "#30445A",
    outlineVariant: "#223449",
    onPrimary: "#00201C",
    error: "#F2B8B5",
    onError: "#601410",
  },
  negro: {
    bg: "#000000",
    onBg: "#F1F1F1",
    surface: "#0E0E0E",
    onSurface: "#F1F1F1",
    surfaceVariant: "#1A1A1A",
    onSurfaceVariant: "#A8A8A8",
    container: "#0E0E0E",
    outline: "#3A3A3A",
    outlineVariant: "#242424",
    onPrimary: "#0A0A0A",
    error: "#F2B8B5",
    onError: "#601410",
  },
  claro: {
    bg: "#F3F7FA",
    onBg: "#0B1B2B",
    surface: "#FFFFFF",
    onSurface: "#0B1B2B",
    surfaceVariant: "#E6EDF2",
    onSurfaceVariant: "#4A5D6E",
    container: "#FFFFFF",
    outline: "#C3D0DA",
    outlineVariant: "#DDE6EC",
    onPrimary: "#FFFFFF",
    error: "#B3261E",
    onError: "#FFFFFF",
  },
};

// Variables CSS que usa todo el simulador (ver la sección "Simulador" en globals.css).
export function variablesTema(a: Ajustes): Record<string, string> {
  const p = paletas[a.tema];
  const acento = coloresApp.find((c) => c.id === a.color) ?? coloresApp[0];
  const primary = a.tema === "claro" ? acento.claro : acento.oscuro;
  const hud = coloresGafas.find((c) => c.id === a.gafasColor)?.color ?? "#4DFF88";
  return {
    "--s-bg": p.bg,
    "--s-on-bg": p.onBg,
    "--s-surface": p.surface,
    "--s-on-surface": p.onSurface,
    "--s-surface-variant": p.surfaceVariant,
    "--s-on-surface-variant": p.onSurfaceVariant,
    "--s-container": p.container,
    "--s-outline": p.outline,
    "--s-outline-variant": p.outlineVariant,
    "--s-primary": primary,
    "--s-on-primary": p.onPrimary,
    "--s-error": p.error,
    "--s-on-error": p.onError,
    "--s-tonal": a.tema === "claro" ? "16%" : "22%",
    "--s-hud": hud,
  };
}

// ---- Tareas ----

export type Tarea = {
  id: number;
  titulo: string;
  dias: number | null; // días desde hoy para la fecha (0 = hoy). null = sin fecha.
  hecha: boolean;
};

export const tareasIniciales: Tarea[] = [
  { id: 1, titulo: "Tarea de química", dias: 3, hecha: false },
  { id: 2, titulo: "Estudiar para el examen de inglés", dias: 1, hecha: false },
  { id: 3, titulo: "Comprar cuaderno cuadriculado", dias: null, hecha: true },
];

export function textoFecha(dias: number | null): string | null {
  if (dias === null) return null;
  if (dias === 0) return "hoy";
  if (dias === 1) return "mañana";
  if (dias === 7) return "en 1 semana";
  return `en ${dias} días`;
}

export const opcionesFecha: { nombre: string; dias: number }[] = [
  { nombre: "Hoy", dias: 0 },
  { nombre: "Mañana", dias: 1 },
  { nombre: "En 1 semana", dias: 7 },
];

// ---- Preguntas de ejemplo para la demo ----
// "pendientes" y "agregar" se responden con las tareas reales de la pestaña Tareas.

export type Pregunta = {
  texto: string;
  tipo: "pendientes" | "agregar" | "fija";
  respuesta?: string;
  tarea?: { titulo: string; dias: number; cuando: string };
};

export const preguntas: Pregunta[] = [
  { texto: "¿Qué tengo pendiente?", tipo: "pendientes" },
  {
    texto: "Agrega tarea: ensayo de sociales para el viernes",
    tipo: "agregar",
    tarea: { titulo: "Ensayo de sociales", dias: 4, cuando: "el viernes" },
  },
  { texto: "Abre YouTube", tipo: "fija", respuesta: "Listo, abriendo YouTube." },
  {
    texto: "Traduce «buenos días» al inglés",
    tipo: "fija",
    respuesta: "«Buenos días» en inglés es «Good morning».",
  },
  { texto: "Pon una alarma a las 6", tipo: "fija", respuesta: "Hecho. Alarma puesta para las 6:00 a. m." },
];

export function responder(p: Pregunta, tareas: Tarea[]): string {
  if (p.tipo === "pendientes") {
    const pendientes = tareas.filter((t) => !t.hecha);
    if (pendientes.length === 0) return "No tienes pendientes. ¡Bien hecho! 🎉";
    const lista = pendientes
      .slice(0, 3)
      .map((t) => {
        const f = textoFecha(t.dias);
        return f ? `${t.titulo} (${f})` : t.titulo;
      })
      .join(", ");
    const resto = pendientes.length > 3 ? ` y ${pendientes.length - 3} más` : "";
    return `Tienes ${pendientes.length} ${pendientes.length === 1 ? "pendiente" : "pendientes"}: ${lista}${resto}.`;
  }
  if (p.tipo === "agregar" && p.tarea) {
    return `Anotado: «${p.tarea.titulo}» para ${p.tarea.cuando}. Ya está en tus tareas.`;
  }
  return p.respuesta ?? "Listo.";
}

// Lo que la app de Android hace y la demo no (porque necesita el celular de verdad).
export const soloEnLaApp = [
  { icono: "🗣", titulo: "Voz de Even", texto: "Voz del celular o de Gemini, estilos y velocidad." },
  { icono: "✦", titulo: "«Hola Even»", texto: "Activarlo solo con la voz." },
  { icono: "🏝", titulo: "Now Bar", texto: "Estilo, color y botones del chip de Even." },
  { icono: "📱", titulo: "Control del celular", texto: "Abrir apps y hacer acciones por voz." },
  { icono: "💬", titulo: "Mensajes y notificaciones", texto: "Leerlos y resumirlos." },
  { icono: "🔗", titulo: "Dispositivos", texto: "Ver tus dispositivos Bluetooth." },
];
