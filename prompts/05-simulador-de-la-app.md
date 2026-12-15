## Prompt del coding agent · Simulador de la app de Even en la página

**P · Persona:** Actúa como un desarrollador web y diseñador de interfaces móviles, experto en recrear apps de Android como demos interactivas en una página web.

**I · Instrucciones:**
1. Agrega una sección nueva **"Pruébala aquí"** justo después de "Lo que Even ya hace hoy", con su puntito en el lado. En ella va un celular dibujado (en el celular de la persona, el simulador ocupa casi todo el ancho) que recrea mi app de Android, tomando como guía el código de `C:\Users\jacob\Downloads\SmartGlassesAI_Prototipo_1\SmartGlassesAI` (pantallas `SmartGlassesApp.kt`, `EvenScreen.kt`, `EvenOrb.kt`, `TasksScreen.kt`, `GlassesViewScreen.kt`, `SettingsScreen.kt`, colores en `AppSettings.kt` y `ui/theme/Theme.kt`). Solo copia el diseño, los textos y los colores, nunca claves ni código del celular.
2. El simulador tiene las 4 pestañas de mi app abajo: **✦ Even · ☑ Tareas · 👓 Gafas · ⚙ Ajustes**, con el tema oscuro azul marino (#091525) y el turquesa de la app (#66E3D1).
3. **Even:** el título "Even" con su estado ("En reposo", "En conversación"…), el círculo de Even animado como en `EvenOrb.kt` (respira al escuchar, un arco gira al pensar, crece al hablar), el chat con burbujas y los botones "🗣 Conversar", "🎙 Una pregunta" y "🔇 Callar". Como la página no tiene la IA real, agrega botones con preguntas de ejemplo ("¿Qué tengo pendiente?", "Abre YouTube", "Traduce 'buenos días' al inglés", "Pon una alarma a las 6"): al tocar una, el círculo pasa por Escuchando → Pensando → Hablando y aparece una respuesta de ejemplo que se escribe poco a poco. "¿Qué tengo pendiente?" responde con las tareas que haya en la pestaña Tareas.
4. **Tareas:** igual que en mi app: "Tareas", "Tienes N pendientes.", el campo "Nueva tarea…" con el botón "+", tarjetas que se pueden tachar, eliminar y ponerles fecha ("Hoy", "Mañana", "En 1 semana"), y la lista de "Terminadas". Empieza con 2 o 3 tareas de ejemplo. Las tareas solo viven mientras la página está abierta.
5. **Gafas:** el "cristal" de las gafas como en `GlassesHud` ("EVEN · DI «HOLA EVEN»", la hora, la pregunta con "›" y la respuesta brillando) encima de las fotos POV que ya están en `public/escenas/`, con los botones "🎙 Preguntar" y "🗣 Conversar" que muestran una respuesta de ejemplo.
6. **Ajustes:** solo los que cambian algo en la demo: Apariencia (tema Claro, Oscuro o Negro AMOLED y color de la app: Turquesa, Azul, Morado, Naranja o Rosa) y Texto de las gafas (tamaño A-, A, A+; posición Arriba, Centro, Abajo; color Verde, Cian, Blanco, Ámbar). Al cambiarlos, el simulador cambia al instante. El resto de opciones de mi app aparece en una lista corta con la etiqueta "Disponible en la app de Android".
7. Pon una etiqueta visible "Demo · respuestas de ejemplo" para que nadie crea que es la IA real.
8. Actualiza también: en `src/content/producto.ts` agrega a "Lo que Even ya hace hoy" la función **"Tareas por voz"** ("Dile a Even «agrega tarea…» y la guarda con su fecha"), y en `FICHA.md` quita "Dictar tareas y pendientes por voz" de "Qué sigue" y agrégalo a lo que ya funciona en la app de Android.

**D · Destinatario:** Visitantes de la página, jurados del Demo Day y estudiantes que quieren probar cómo se siente usar Even sin instalar nada.

**L · Límites:**
- No cambies las demás secciones, la vista de gafas de la portada ni los colores de la marca de la página (turquesa #14B8A6 y azul noche #0F172A). Los colores de la app solo se usan dentro del simulador.
- No conectes ninguna IA ni servicio nuevo: todas las respuestas son de ejemplo y están escritas en el código.
- Hazlo sin librerías nuevas.
- Si la persona tiene activada en su celular la opción de menos movimiento, las animaciones del simulador se quedan quietas.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En la sección "Pruébala aquí" hay un celular con las 4 pestañas de la app que funcionan al tocarlas.
- En Even, al tocar una pregunta de ejemplo, el círculo escucha, piensa y habla, y la respuesta aparece en el chat.
- En Tareas puedo agregar, tachar y eliminar tareas, y Even las nombra cuando le pregunto qué tengo pendiente.
- En Gafas se ve la respuesta brillando sobre la foto, y en Ajustes cambiar el tema, el color o el texto de las gafas se ve al instante.
- "Lo que Even ya hace hoy" incluye "Tareas por voz" y la ficha está actualizada.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
