## Prompt del coding agent · Dibujos animados en "Cómo funciona" y "La visión"

**P · Persona:** Actúa como un diseñador de interfaces e ilustrador de productos tecnológicos, experto en íconos simples y animaciones suaves que explican una idea sin necesidad de leer.

**I · Instrucciones:**
1. En la sección "Cómo funciona" de `src/app/page.tsx`, agrega en cada uno de los 3 pasos un dibujo simple y animado, hecho con líneas turquesa al estilo de la marca:
   - Paso 1 «Dile Hola Even»: una onda de voz que se mueve, como si alguien estuviera hablando. 🎙
   - Paso 2 «Even entiende y actúa»: un cerebro o chip de IA con pequeños destellos que se encienden. 🧠
   - Paso 3 «Te responde breve»: unas gafas con una línea de texto que aparece en el lente. 👓
   Entre un paso y el siguiente, en computador, agrega una flecha o línea punteada que los conecte.
2. En la sección "La visión", convierte las 3 etapas en una línea de tiempo: una línea que se va llenando de turquesa a medida que la persona desliza por la sección, con un punto que se ilumina al llegar a cada etapa. Cada etapa tiene su propio dibujo simple:
   - Hoy: un celular.
   - Después: unas gafas conectadas al celular.
   - La meta: unas gafas solas con un pequeño brillo de IA.
3. Haz los dibujos directamente en el código, como dibujos de líneas (SVG), sin imágenes externas ni librerías nuevas, para que carguen rápido y se vean nítidos en cualquier pantalla.
4. Los dibujos aparecen con las mismas animaciones suaves que ya tiene la página al llegar a la sección.

**D · Destinatario:** Estudiantes de colegio y visitantes que conocen SmartGlasses AI por primera vez, sobre todo desde el celular, y que entienden más rápido con dibujos que con texto.

**L · Límites:**
- No cambies los textos de `src/content/producto.ts`, las demás secciones, la vista de gafas con escenas ni los colores de la marca (turquesa #14B8A6 y azul noche #0F172A).
- Mantén las secciones a pantalla completa, los puntitos del lado y las animaciones que ya existen.
- Si la persona tiene activada en su celular la opción de menos movimiento, los dibujos se ven quietos y la línea de tiempo aparece completa.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular (en el celular, la línea de tiempo va de arriba hacia abajo).

**E · Estructura y cómo sabremos que quedó:**
- En "Cómo funciona" cada paso tiene su dibujo animado: la onda de voz se mueve, el cerebro brilla y aparece texto en las gafas.
- En "La visión", al deslizar, la línea se llena de turquesa y cada etapa se ilumina con su dibujo: celular, gafas conectadas, gafas solas.
- En el celular todo se ve completo y ordenado de arriba hacia abajo, sin salirse de la pantalla.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

**Siguientes pasos (otro prompt):** animación de notificaciones en "El problema" e íconos grandes con frase destacada en "Por qué usarlo".
