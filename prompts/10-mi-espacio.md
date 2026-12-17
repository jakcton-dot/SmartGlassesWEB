## Prompt del coding agent · "Mi espacio": tu parte privada con el diseño de la app

**P · Persona:** Actúa como diseñador de apps para jóvenes y desarrollador web, que hace que la página se sienta igual a la app SmartGlasses AI.

**I · Instrucciones:**
1. Convierte la página privada `/mis-datos` en **"Mi espacio"**, en la dirección `/mi-espacio`. Haz que `/mis-datos` lleve a `/mi-espacio`, porque el botón "Abrir la web" de la app usa esa dirección.
2. Arriba pon un encabezado con degradado como el de la app (el `HeroBanner` de `Decor.kt`). Reutiliza el `Encabezado` del simulador (`src/app/simulador/encabezado.tsx`). Debe mostrar un saludo con tu nombre, la fecha de hoy y un resumen corto: tareas pendientes y cuánto te queda este mes.
3. Pon 4 pestañas, como la barra de la app: **Tareas · Gastos · Ajustes · Ideas**.
   - **Tareas:** las mismas de hoy (agregar, marcar hecha, editar, borrar), con el estilo de la pantalla de Tareas de la app: barra de progreso y tareas agrupadas por fecha.
   - **Gastos:** los mismos de hoy, con el estilo de la pantalla de Gastos de la app: "Te queda", gráfico de pastel "En qué se va" (reutiliza `GraficoPastel` de `pantalla-gastos.tsx`) y lista por día. Usa las categorías de la app (`DEFAULT_CATEGORIES` en `ExpenseStore.kt`: Comida, Salidas, Transporte, Tecnología, Ropa, Colegio, Suscripciones, Regalos, Otros).
   - **Ajustes:** tus ajustes guardados en la cuenta (tema, color, encabezado, voz favorita, vista de gafas). Reutiliza lo que ya guarda el simulador (`leerAjustes` / `guardarAjustes`). El encabezado y el color que elijas cambian "Mi espacio" al instante. Agrega una tarjeta "App conectada" que diga si tu celular está conectado y cuándo se sincronizó por última vez.
   - **Ideas:** el buzón de ideas, con tus ideas enviadas (reutiliza `src/app/buzon`).
4. Mantén el botón "Traer lo último de la app" y el aviso de "Sincronizado con la app".
5. Cuando tengas la sesión iniciada, el botón de arriba de la portada debe decir **"Mi espacio"** y llevar a `/mi-espacio`. "Mi cuenta" queda solo para tu nombre, correo y cerrar sesión, con un enlace a "Mi espacio".

**D · Destinatario:** yo y cualquier estudiante que use SmartGlasses AI y quiera ver y manejar desde el computador lo mismo que tiene en la app.

**L · Límites:**
- No cambies la portada (solo el texto del botón de arriba), el simulador ni la app de Android.
- No cambies cómo se sincroniza con la app (`/api/app/sync`, `/api/app/salir`, `/app/conectar`) ni las tablas de Supabase, salvo lo mínimo para leer cuándo se sincronizó el celular.
- Cada persona ve y cambia solo lo suyo. Nada de Supabase llega al navegador.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular: las pestañas abajo, como en la app.

**E · Estructura y cómo sabremos que quedó:**
- En el link, con la sesión iniciada, el botón de arriba dice "Mi espacio" y abre una página que se parece a la app: encabezado con degradado y 4 pestañas.
- Agrego una tarea y un gasto en "Mi espacio" y aparecen en la app (y al revés).
- Cambio el encabezado en Ajustes, recargo y sigue igual.
- En el celular se ve bien, sin nada cortado.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
