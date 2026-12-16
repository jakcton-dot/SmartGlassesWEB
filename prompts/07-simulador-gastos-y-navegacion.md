## Prompt del coding agent · Simulador con Gastos, navegación y diseño nuevo

**P · Persona:** Actúa como un desarrollador web y diseñador de interfaces móviles, experto en recrear apps de Android como demos interactivas en una página web.

**I · Instrucciones:**
1. Actualiza el simulador (`src/app/simulador/`) con lo nuevo de mi app de Android, tomando como guía el código de `C:\Users\jacob\Downloads\SmartGlassesAI_Prototipo_1\SmartGlassesAI` (sobre todo `SmartGlassesApp.kt`, `ExpensesScreen.kt`, `ExpenseStore.kt`, `Charts.kt`, `GlassesLink.kt`, `GlassesViewScreen.kt`, `Decor.kt` y `EvenScreen.kt`). Solo copia el diseño, los textos y los colores, nunca claves ni código del celular.
2. **Pestaña Gastos:** agrega la quinta pestaña abajo, en el mismo orden que mi app: Even · Tareas · **Gastos** · Gafas · Ajustes. Debe mostrar un encabezado con "TE QUEDA", la plata disponible de la mesada y lo gastado, el mensaje "Puedes gastar unos $X por día hasta tu próxima mesada", los gastos de ejemplo con su categoría (por ejemplo Comida, Transporte, Salidas, Otros) y la sección "En qué se va" por categorías. Se puede agregar un gasto a mano. Los montos van en pesos colombianos ($12.000). Empieza con 3 o 4 gastos de ejemplo.
3. **Gastos por voz:** en Even, agrega la pregunta de ejemplo «Gasté 12 mil en empanadas»: Even responde que lo anotó y el gasto aparece en la pestaña Gastos (igual que hoy pasa con «Agrega tarea…»).
4. **Gráfica en el chat:** agrega la pregunta «Hazme un gráfico de mis gastos»: Even responde con una burbuja que trae un gráfico de pastel de los gastos por categoría, hecho con los gastos que haya en la pestaña Gastos.
5. **Navegación en las gafas:** en la pestaña Gafas, agrega un botón «🧭 Llévame al estadio» que muestra en el cristal "IR A ESTADIO", una flecha grande del color de las gafas y la indicación (por ejemplo "En 200 m gira a la derecha"), que avanza sola por 3 o 4 pasos hasta "Llegaste a tu destino".
6. **Diseño nuevo:** pon los encabezados con degradado de color como en `Decor.kt` (título grande con degradado y círculos decorativos suaves) en las pantallas que lo usan en mi app. En Ajustes → Apariencia, agrega "Encabezados" con las opciones de `BannerTheme` (Color de la app, Océano, Atardecer, Aurora, Bosque, Medianoche, Dorado, Grafito), que cambian al instante.
7. En el chat de Even, agrega un botón pequeño "Guardar" como en mi app (solo muestra el aviso "Conversación guardada", sin pantalla aparte).
8. Actualiza el texto de la sección "Pruébala aquí" en `src/app/page.tsx` para que nombre también Gastos y la navegación.

**D · Destinatario:** Visitantes de la página, jurados del Demo Day y estudiantes que quieren probar cómo se siente usar Even sin instalar nada.

**L · Límites:**
- No incluyas importar ni exportar gastos (Excel o Google Sheets).
- No conectes ninguna IA ni servicio nuevo: todas las respuestas, gastos y rutas son de ejemplo y viven solo mientras la página está abierta.
- No cambies el resto de la página ni su estilo elegante; los colores de la app solo se usan dentro del simulador.
- Hazlo sin librerías nuevas (el gráfico se dibuja a mano), y que respete la opción de menos movimiento.
- Mantén la etiqueta "Demo · respuestas de ejemplo".
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- El simulador tiene 5 pestañas y la de Gastos muestra lo que me queda, el gasto por día y las categorías.
- Al tocar «Gasté 12 mil en empanadas», el gasto aparece en Gastos; al pedir el gráfico, sale un pastel en el chat.
- En Gafas, «Llévame al estadio» muestra la flecha y las indicaciones paso a paso en el cristal.
- Los encabezados tienen degradado y lo puedo cambiar en Ajustes.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
