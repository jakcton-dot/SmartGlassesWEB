## Prompt del coding agent · Logo de SmartGlasses AI

**P · Persona:** Actúa como diseñador de marca y desarrollador web que cuida los detalles.

**I · Instrucciones:**
1. Toma el logo del archivo `C:\Users\jacob\Downloads\SmartGlassesAI-logo.zip`. Trae: el ícono con fondo oscuro (`smartglasses-logo.svg` y PNG de 192, 512 y 1024), el logo sin fondo para fondo oscuro (`smartglasses-logo-transparente-claro.svg/.png`), el de fondo claro (`…-transparente-oscuro`) y `favicon.ico`. Copia solo los que uses a `public/logo/`.
2. **Pestaña del navegador:** cambia el favicon actual (`src/app/favicon.ico`) por el del logo y agrega el ícono para celulares (cuando alguien guarda la página en su pantalla de inicio), usando la forma que pide esta versión de Next.js.
3. **Barra de arriba:** pon el logo pequeño (el ícono con fondo oscuro, esquinas redondeadas) a la izquierda de "SmartGlasses AI" en `src/app/page.tsx`. Haz lo mismo en `src/app/mi-cuenta/page.tsx`.
4. **Pie de página:** agrega el logo pequeño y discreto junto al nombre, sin quitar "Hecho en NEXT".
5. **Simulador:** el logo es también el de la app. En la pestaña Ajustes (`src/app/simulador/pantalla-ajustes.tsx`) agrega una tarjeta "Acerca de" con el ícono, "SmartGlasses AI", "Prototipo 1 · Even" y una frase corta.
6. Pon un texto alternativo claro al logo ("Logo de SmartGlasses AI") para lectores de pantalla.

**D · Destinatario:** jóvenes de 13 a 17 años que visitan la página o prueban el simulador, y quien vea la página en el pitch.

**L · Límites:**
- No cambies el resto de la página, su estilo elegante ni los colores. No redibujes ni cambies el logo.
- No agregues librerías nuevas.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En el link se ve el logo junto al nombre arriba, en el pie de página, en Mi cuenta y en Ajustes del simulador.
- La pestaña del navegador muestra el logo en vez del ícono de antes.
- En celular el logo no tapa ni empuja nada.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
