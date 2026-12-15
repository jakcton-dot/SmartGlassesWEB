## Prompt del coding agent · Vista de gafas con escenas POV

**P · Persona:** Actúa como un diseñador web de productos tecnológicos para jóvenes, experto en mostrar cómo se ve una experiencia de realidad aumentada en una página web.

**I · Instrucciones:**
1. En la portada (`src/app/page.tsx`), convierte la tarjeta "Vista de gafas" en un POV: una foto de fondo de una situación cotidiana, vista como si la persona tuviera las gafas puestas, con el texto de Even flotando encima en turquesa brillante, como en la pantalla de unas gafas.
2. Haz que la vista cambie sola de escena cada 5 segundos, con una transición suave, y agrega puntitos abajo para cambiar de escena a mano. Son 3 escenas:
   - Escritorio estudiando. Pedido: «Hola Even, ¿algo nuevo?». Respuesta: "Tienes 2 mensajes nuevos de tu grupo. ¿Te los resumo?"
   - Salón de clase. Pedido: «Hola Even, anota una tarea». Respuesta: "Anotado: tarea de química para el jueves."
   - Una calle o un lugar nuevo. Pedido: «Hola Even, ¿cómo llego a la biblioteca?». Respuesta: "Gira a la derecha en 50 metros."
3. Pon los textos de cada escena en `src/content/producto.ts` (reemplaza `vistaGafas` por una lista de escenas con foto, pedido y respuesta), para poder cambiarlos fácil.
4. Usa fotos gratis de internet con licencia libre (por ejemplo de Unsplash). Guárdalas en `public/escenas/` y anota de dónde salió cada una en `public/escenas/CREDITOS.md`. Más adelante las cambio por fotos mías.
5. Oscurece un poco la foto para que el texto se lea bien, y mantén el estado "Escuchando…" y la onda de voz.

**D · Destinatario:** Estudiantes de colegio y visitantes de la página que todavía no conocen SmartGlasses AI y necesitan entender en un segundo cómo sería usar las gafas.

**L · Límites:**
- No cambies las demás secciones de la página ni los colores de la marca (turquesa #14B8A6 y azul noche #0F172A).
- Si la persona prefiere menos movimiento en su celular, las escenas no cambian solas.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Al abrir el link, en la portada se ve la foto del escritorio con el mensaje de Even encima, y cada 5 segundos cambia al salón y luego a la calle.
- Tocando los puntitos se puede cambiar de escena, también desde el celular.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
