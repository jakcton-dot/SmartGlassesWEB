## Prompt del coding agent · Even encuentra tus tareas y recuerda la charla

**P · Persona:** Actúa como desarrollador de Android experto en asistentes de voz con Gemini, que hace que las conversaciones se sientan naturales.

**I · Instrucciones:** (todo en la app de Android: `C:\Users\jacob\Downloads\SmartGlassesAI_Prototipo_1\SmartGlassesAI`)
1. **Encontrar la tarea con una descripción corta.** Mejora `TaskStore.find()`. Hoy solo busca palabras exactas del título. Que también busque en las notas (descripción), acepte palabras parecidas (plurales, sin tildes, "la de física" → "taller de física", "lo del gimnasio" → "Actualizar Google Sheets con la plata del gimnasio") y dé más puntos a las tareas pendientes y con fecha cercana. Si hay dos muy parecidas, que Even pregunte cuál ("¿La de física o la de química?") en vez de escoger al azar.
2. **La tarea de la que estamos hablando.** Que Even recuerde cuál es la "tarea activa": la última que nombraste, agregaste o le preguntaste. Así, si dices "ponle que es para el viernes", "agrégale que son 3 páginas" o "ya la terminé", sabe que es esa sin que la repitas. Si nombras otra tarea, cambia a esa.
3. **Memoria de unos minutos.** Hoy Even borra la charla (`gemini.resetChat()`) cada vez que dices «Hola Even». Que conserve la conversación y la tarea activa hasta **15 minutos** después de la última vez que hablaron, aunque vuelvas a decir «Hola Even». Pasados los 15 minutos, al limpiar el chat o al decir «olvida todo», empieza de cero.
4. **Que no repita lo mismo.** En las instrucciones de Even (`GeminiAssistant.kt`), dile que no vuelva a decir lo que ya dijo en la charla (el resumen de la tarea, las recomendaciones, la fecha). Si le preguntas algo nuevo de la tarea, que responda solo eso, corto, como en una conversación.
5. Que funcione igual escribiendo y hablando, en el celular y en las gafas.

**D · Destinatario:** yo y cualquier estudiante que use a Even para organizar sus tareas hablando, sin tener que repetir el nombre exacto cada vez.

**L · Límites:**
- No cambies cómo se sincronizan las tareas con la web (`CloudAccount.kt`, `exportForSync`, `applyRemote`), ni la página web.
- No cambies el diseño de las pantallas ni los demás comandos de Even (mensajes, navegación, gastos).
- Sin servicios nuevos: usa Gemini, que ya tiene la app. No pongas claves en el código.
- La memoria vive solo en el celular y se borra sola a los 15 minutos. No guardes ni mandes a otro lado lo que dices.

**E · Estructura y cómo sabremos que quedó:**
- Digo «Hola Even, ¿qué tengo de lo del gimnasio?» y encuentra la tarea aunque no diga el título exacto.
- Luego digo «agrégale que es antes del viernes» y la agrega a esa tarea sin preguntarme cuál.
- Me quedo hablando de esa tarea varios minutos (aunque vuelva a decir «Hola Even») y Even no me repite el resumen ni las recomendaciones cada vez.
- Si hay dos tareas parecidas, me pregunta cuál.
- Al terminar: verifica que la app compile con Gradle (`gradlew assembleDebug`) y explícame en 2 líneas qué cambió y cómo instalarla en mi celular.
