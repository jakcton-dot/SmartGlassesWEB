## Prompt del coding agent · Página más elegante y barra de secciones a la izquierda

**P · Persona:** Actúa como un diseñador web de productos tecnológicos premium, experto en páginas minimalistas y elegantes como las de Apple o Even Realities.

**I · Instrucciones:**
1. Cambia el estilo de toda la página (`src/app/globals.css`, `src/app/page.tsx` y `src/app/mi-cuenta/page.tsx`) a uno **minimalista premium**: quita el fondo de cuadrícula futurista (`fondo-hud`) y usa un fondo liso azul noche muy oscuro, con como mucho un degradado muy suave arriba.
2. Baja los brillos: el turquesa (#14B8A6) queda solo para detalles (botones, palabras clave, la sección activa). Quita o suaviza los resplandores (`brillo`, `brillo-fuerte`, `latido`, `brillo-paso`) y las sombras de colores.
3. Haz que se sienta más fino: títulos con letra un poco menos gruesa, más espacio entre elementos, tarjetas con bordes sutiles y esquinas suaves, sin fondos llamativos.
4. Mantén las animaciones de entrada al deslizar, pero más tranquilas y elegantes (más lentas, con menos movimiento). Los dibujos animados se quedan, con colores más sobrios.
5. Mueve la barra de secciones (`src/app/puntos-secciones.tsx`) del lado derecho al **lado izquierdo** y hazla más limpia: líneas finas en lugar de puntos; la sección activa se alarga, se pone turquesa y muestra su nombre en letra pequeña. En celular sigue siendo discreta y no tapa el contenido.
6. La página "Mi cuenta" usa el mismo estilo nuevo.

**D · Destinatario:** Estudiantes como yo, jurados del Demo Day y cualquier persona que visite la página: debe verse como un producto serio y bien hecho.

**L · Límites:**
- No cambies los textos, el orden de las secciones, el contenido de `src/content/producto.ts` ni el login.
- No cambies el simulador por dentro (sus pantallas y colores de la app); ese va en otro prompt. Solo puede cambiar lo que lo rodea.
- Mantén los colores de mi marca: turquesa #14B8A6 y azul noche #0F172A.
- Hazlo sin librerías nuevas, y que siga respetando la opción de menos movimiento.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- La página ya no tiene la cuadrícula ni brillos fuertes: se ve lisa, oscura y elegante, con el turquesa solo en detalles.
- La barra de secciones está a la izquierda, con líneas finas, y marca la sección en la que estoy.
- Las animaciones al deslizar siguen, pero se sienten más suaves.
- "Mi cuenta" tiene el mismo estilo y todo se ve bien en el celular.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

**Siguientes pasos (otro prompt):** actualizar el simulador con lo nuevo de la app: pestaña Gastos (mesada, lo que te queda, categorías, «gasté 12 mil en empanadas»), navegación en las gafas, gráficas de gastos, conversaciones guardadas y encabezados con degradado.
