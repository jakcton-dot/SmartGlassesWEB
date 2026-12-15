## Prompt del coding agent · Animación en "El problema" e íconos en "Por qué usarlo"

**P · Persona:** Actúa como un diseñador de interfaces e ilustrador de productos tecnológicos, experto en contar un problema con una animación simple y en destacar beneficios de forma visual.

**I · Instrucciones:**
1. En la sección "El problema" de `src/app/page.tsx`, al lado del texto (debajo en el celular), agrega un dibujo de un celular hecho con líneas turquesa (SVG) donde van apareciendo notificaciones una tras otra, como globitos que se apilan: "Grupo del colegio · 12 mensajes", "Correo: tarea de química", "Recordatorio: examen", "Instagram · 5 notificaciones". Cuando se llenan, se borran y empiezan de nuevo.
2. Debajo del dibujo, agrega una comparación corta: **Sin Even:** sacar el celular → desbloquearlo → abrir la app → buscar (4 pasos). **Con Even:** decir «Hola Even» (1 paso). Los 4 pasos aparecen uno tras otro y el "1 paso" de Even se ilumina en turquesa. No uses cifras o estadísticas inventadas.
3. En la sección "Por qué usarlo", agrega a cada beneficio un ícono grande dibujado con líneas turquesa (SVG): Concéntrate → una diana o un foco; Manos libres → una mano abierta; Ahorra tiempo → un reloj. Agrega también una frase corta destacada en cada uno: "Cero distracciones", "Sin tocar la pantalla" y "Una frase basta".
4. Pon los textos nuevos (notificaciones, pasos y frases destacadas) en `src/content/producto.ts` para poder cambiarlos fácil, sin cambiar los textos que ya existen.
5. Hazlo sin imágenes externas ni librerías nuevas, y que todo aparezca con las mismas animaciones suaves que ya tiene la página al llegar a la sección.

**D · Destinatario:** Estudiantes de colegio y visitantes que conocen SmartGlasses AI por primera vez, sobre todo desde el celular, y que se identifican con el problema de distraerse con el celular.

**L · Límites:**
- No cambies los textos que ya existen en `src/content/producto.ts`, las demás secciones, la vista de gafas con escenas ni los colores de la marca (turquesa #14B8A6 y azul noche #0F172A).
- Mantén las secciones a pantalla completa, los puntitos del lado, los dibujos de "Cómo funciona" y la línea de tiempo de "La visión".
- Si la persona tiene activada en su celular la opción de menos movimiento, las notificaciones y los pasos se ven quietos y completos.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En "El problema" se ve un celular al que le llegan notificaciones una tras otra, y debajo la comparación de 4 pasos sin Even contra 1 paso con Even.
- En "Por qué usarlo" cada beneficio tiene su ícono grande y su frase destacada.
- En el celular todo se ve completo, ordenado y sin salirse de la pantalla.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
