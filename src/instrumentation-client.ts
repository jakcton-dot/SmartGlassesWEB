import posthog from "posthog-js";

// Métricas con PostHog: "el contador del local". Cuenta visitas y clics, sin datos personales.
// La clave de PostHog es pública por diseño (solo sirve para mandar datos, no para leerlos).

/** ¿Desde qué tipo de aparato entra la gente? (lo que pide la ficha: Android vs. Apple). */
function plataforma(): string {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return "Android";
  if (/iphone|ipad|ipod|macintosh|mac os x/i.test(ua)) return "Apple";
  if (/windows/i.test(ua)) return "Windows";
  return "Otro";
}

const clave = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (clave) {
  try {
    posthog.init(clave, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
      defaults: "2026-01-30",
      // Privacidad: nada de datos personales.
      person_profiles: "never", // no se crean perfiles de personas, solo se cuentan visitas
      disable_session_recording: true, // no se graba la pantalla (Mi espacio tiene tus tareas y conversaciones)
      enable_recording_console_log: false,
      mask_all_text: true, // los clics no mandan el texto de lo que tocaste (por ejemplo, el nombre de una tarea)
      mask_all_element_attributes: true,
      disable_surveys: true,
    });
    // Cada visita lleva el tipo de aparato, para la gráfica de Android vs. Apple.
    posthog.register({ plataforma: plataforma() });
  } catch {
    // Si PostHog falla, la página sigue funcionando igual.
  }
}
