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

  // Escenas de la vista de gafas de la portada (POV: lo que ves con las gafas puestas).
  // Las fotos están en public/escenas/ (créditos en public/escenas/CREDITOS.md).
  escenas: [
    {
      lugar: "Estudiando en tu escritorio",
      foto: "/escenas/escritorio.jpg",
      pedido: "«Hola Even, ¿algo nuevo?»",
      respuesta: "Tienes 2 mensajes nuevos de tu grupo. ¿Te los resumo?",
    },
    {
      lugar: "En el salón de clase",
      foto: "/escenas/salon.jpg",
      pedido: "«Hola Even, anota una tarea»",
      respuesta: "Anotado: tarea de química para el jueves.",
    },
    {
      lugar: "En un lugar nuevo",
      foto: "/escenas/calle.jpg",
      pedido: "«Hola Even, ¿cómo llego a la biblioteca?»",
      respuesta: "Gira a la derecha en 50 metros.",
    },
  ],

  problema: {
    titulo: "Revisar algo rápido nunca es rápido",
    texto:
      "Para ver un mensaje, traducir un texto o anotar una tarea tienes que sacar el celular, desbloquearlo y saltar entre varias apps. Cuando lo vuelves a guardar, ya perdiste la concentración.",
    // Notificaciones que van llegando al celular del dibujo.
    notificaciones: [
      { icono: "💬", texto: "Grupo del colegio · 12 mensajes" },
      { icono: "✉️", texto: "Correo: tarea de química" },
      { icono: "⏰", texto: "Recordatorio: examen" },
      { icono: "📸", texto: "Instagram · 5 notificaciones" },
    ],
    // Comparación de pasos: sin Even vs. con Even.
    sinEven: ["Sacar el celular", "Desbloquearlo", "Abrir la app", "Buscar"],
    conEven: "Decir «Hola Even»",
  },

  pasos: [
    { titulo: "Dile «Hola Even»", texto: "Le hablas a tus gafas, sin tocar el celular." },
    { titulo: "Even entiende y actúa", texto: "La IA interpreta lo que pides y lo hace en tu celular: abrir una app, resumir o anotar." },
    { titulo: "Te responde breve", texto: "Escuchas la respuesta y la ves en la vista de gafas, sin perder el hilo." },
  ],

  beneficios: [
    {
      titulo: "Concéntrate",
      texto: "Menos veces sacando el celular en clase o mientras estudias.",
      destacado: "Cero distracciones",
    },
    {
      titulo: "Manos libres",
      texto: "Útil si estás ocupado o tienes dificultades para ver la pantalla.",
      destacado: "Sin tocar la pantalla",
    },
    {
      titulo: "Ahorra tiempo",
      texto: "Una frase reemplaza varios toques entre apps.",
      destacado: "Una frase basta",
    },
  ],

  // Funciones que ya tiene la app de Android.
  funciones: [
    { icono: "🗣", titulo: "«Hola Even»", texto: "Actívalo solo con la voz y elige entre varias voces de IA." },
    { icono: "☑", titulo: "Tareas por voz", texto: "Dile a Even «agrega tarea…» y la guarda con su fecha." },
    { icono: "🔔", titulo: "Resume tus notificaciones", texto: "Te cuenta lo importante sin que abras cada app." },
    { icono: "🌎", titulo: "Traduce al instante", texto: "Traduce a inglés, español o francés en vez de responder." },
    { icono: "📱", titulo: "Controla tu celular", texto: "Abre apps y hace acciones por ti con un comando de voz." },
    { icono: "👓", titulo: "Vista de gafas", texto: "Elige tamaño, posición y color del texto que ves." },
    { icono: "🏝", titulo: "Now Bar", texto: "Mira en tu pantalla si Even está escuchando, pensando o hablando." },
    { icono: "🔗", titulo: "Tus dispositivos", texto: "Pregúntale qué audífonos o aparatos Bluetooth tienes conectados." },
  ],

  vision: [
    { etapa: "Hoy", titulo: "La app", texto: "El software funciona en el celular, que hace todo el trabajo." },
    { etapa: "Después", titulo: "Con las Even Realities G2", texto: "Even funciona con estas gafas abiertas para desarrolladores, adaptado a estudiantes." },
    { etapa: "La meta", titulo: "Gafas para todos", texto: "Una opción de gafas más barata, que llegue a más países." },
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
        "Hoy no: la app funciona en tu celular. Está diseñada para las gafas Even Realities G2 y, a futuro, queremos una opción más barata.",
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
