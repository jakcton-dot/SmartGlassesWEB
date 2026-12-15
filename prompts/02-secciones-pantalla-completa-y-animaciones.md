## Prompt del coding agent · Secciones a pantalla completa con animaciones suaves

**P · Persona:** Actúa como un diseñador web de productos tecnológicos, experto en páginas fluidas y animaciones suaves que se sienten modernas sin marear.

**I · Instrucciones:**
1. En `src/app/page.tsx`, haz que cada parte de la página sea su propia sección a pantalla completa: portada, el problema, cómo funciona, lo que Even ya hace, por qué usarlo, la visión y preguntas frecuentes.
2. Al deslizar, la página se acomoda sola en la siguiente sección. Si una sección tiene más contenido del que cabe en la pantalla (por ejemplo en el celular), se debe poder seguir deslizando dentro de ella sin que salte ni corte nada.
3. Agrega animaciones suaves y elegantes: cuando llegas a una sección, el título y las tarjetas aparecen subiendo y pasando de transparentes a visibles, una tras otra con un pequeño retraso. Las animaciones son cortas, de menos de 1 segundo.
4. Agrega a un lado de la pantalla unos puntitos turquesa, uno por sección, que muestren en qué parte vas. Al tocar un puntito, la página va a esa sección. En el celular los puntitos son pequeños y no tapan el contenido.
5. Hazlo sin agregar librerías nuevas, solo con lo que ya tiene el proyecto.

**D · Destinatario:** Estudiantes de colegio y visitantes que conocen SmartGlasses AI por primera vez, sobre todo desde el celular.

**L · Límites:**
- No cambies los textos de `src/content/producto.ts`, la vista de gafas con escenas ni los colores de la marca (turquesa #14B8A6 y azul noche #0F172A).
- Si la persona tiene activada en su celular la opción de menos movimiento, no hay animaciones y la página no se acomoda sola.
- Los menús de arriba ("La app", "Cómo funciona") y los botones siguen llevando a su sección.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Al abrir el link y deslizar, cada sección ocupa toda la pantalla, la página se acomoda en cada una y su contenido aparece subiendo suavemente.
- Los puntitos del lado marcan la sección actual y llevan a otra al tocarlos.
- En el celular todo se lee completo, nada queda cortado y nada se sale de la pantalla.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
