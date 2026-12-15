// Contenido de la landing de SmartGlasses AI (sale de FICHA.md).
// Puedes pedirle cambios a Claude con tus palabras: "cambia el título", "agrega una pregunta", etc.

export const producto = {
  nombre: "SmartGlasses AI",
  asistente: "Even",
  etiqueta: "Asistente de voz para gafas inteligentes",
  // Frase del proyecto: ¿Qué es? → ¿Para quién? → ¿Qué soluciona?
  titulo: "Tu celular, sin sacar el celular.",
  subtitulo:
    "SmartGlasses AI es un asistente de voz para unas gafas conectadas al celular. Revisa mensajes, resume correos, guarda recordatorios y te orienta en lugares nuevos, para que estudies sin distraerte con la pantalla.",
  botonPrincipal: "Conoce a Even",
  botonSecundario: "Cómo funciona",

  // Lo que se ve en la vista de gafas de la portada.
  vistaGafas: {
    estado: "Escuchando…",
    pedido: "«Hola Even, ¿qué tengo pendiente?»",
    respuesta: "Tarea de química para el jueves y 2 mensajes nuevos de tu grupo.",
  },

  problema: {
    titulo: "Revisar algo rápido nunca es rápido",
    texto:
      "Para ver un mensaje, traducir un texto o anotar una tarea tienes que sacar el celular, desbloquearlo y saltar entre varias apps. Cuando lo vuelves a guardar, ya perdiste la concentración.",
  },

  pasos: [
    { titulo: "Dile «Hola Even»", texto: "Le hablas a tus gafas, sin tocar el celular." },
    { titulo: "Even entiende y actúa", texto: "La IA interpreta lo que pides y lo hace en tu celular: abrir una app, resumir o anotar." },
    { titulo: "Te responde breve", texto: "Escuchas la respuesta y la ves en la vista de gafas, sin perder el hilo." },
  ],

  beneficios: [
    { titulo: "Concéntrate", texto: "Menos veces sacando el celular en clase o mientras estudias." },
    { titulo: "Manos libres", texto: "Útil si estás ocupado o tienes dificultades para ver la pantalla." },
    { titulo: "Ahorra tiempo", texto: "Una frase reemplaza varios toques entre apps." },
  ],

  // Funciones que ya tiene la app de Android.
  funciones: [
    { icono: "🗣", titulo: "«Hola Even»", texto: "Actívalo solo con la voz y elige entre varias voces de IA." },
    { icono: "🔔", titulo: "Resume tus notificaciones", texto: "Te cuenta lo importante sin que abras cada app." },
    { icono: "🌎", titulo: "Traduce al instante", texto: "Traduce a inglés, español o francés en vez de responder." },
    { icono: "📱", titulo: "Controla tu celular", texto: "Abre apps y hace acciones por ti con un comando de voz." },
    { icono: "👓", titulo: "Vista de gafas", texto: "Elige tamaño, posición y color del texto que ves." },
    { icono: "🏝", titulo: "Now Bar", texto: "Mira en tu pantalla si Even está escuchando, pensando o hablando." },
  ],

  vision: [
    { etapa: "Hoy", titulo: "La app", texto: "El software funciona en el celular, que hace todo el trabajo." },
    { etapa: "Después", titulo: "El prototipo", texto: "Unas gafas propias que se conectan al celular y usan este software." },
    { etapa: "La meta", titulo: "Gafas que piensan solas", texto: "Toda la IA dentro de las gafas, sin depender del celular." },
  ],

  preguntas: [
    {
      pregunta: "¿Qué es SmartGlasses AI?",
      respuesta:
        "Un asistente de voz, llamado Even, que conecta unas gafas con tu celular para que hagas cosas hablando en vez de mirar la pantalla.",
    },
    {
      pregunta: "¿Necesito comprar unas gafas especiales?",
      respuesta:
        "Hoy no: la app funciona en tu celular. El siguiente paso del proyecto es construir un prototipo de gafas propio.",
    },
    {
      pregunta: "¿Funciona en iPhone?",
      respuesta: "Por ahora es solo para Android. La versión para iPhone está en los planes.",
    },
    {
      pregunta: "¿Qué viene después?",
      respuesta:
        "Dictar tareas por voz, resumir correos, guiarte en lugares que no conoces y, al final, gafas que funcionen solas.",
    },
  ],

  // Colores de la marca.
  colores: {
    principal: "#14B8A6", // turquesa
    secundario: "#0F172A", // azul noche
  },
};
