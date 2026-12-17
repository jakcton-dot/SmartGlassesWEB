## Prompt del coding agent · Mis conversaciones con Even en "Mi espacio" (paso 1 de 2)

**P · Persona:** Actúa como desarrollador full-stack (Next.js + Android) que cuida mucho la privacidad de lo que la gente habla con su asistente.

**I · Instrucciones:**
1. **Base de datos (Supabase):** crea la tabla `conversaciones` (id, user_id, titulo, guardada_en, origen "voz"/"app"/"gafas", mensajes en JSON [{de_usuario, texto}], actualizada, borrada). Igual que `tareas` y `gastos`: RLS activado, sin acceso público, y solo el servidor la lee.
2. **App de Android** (`C:\Users\jacob\Downloads\SmartGlassesAI_Prototipo_1\SmartGlassesAI`):
   - En `ConversationStore.kt` agrega `exportForSync()` y `applyRemote()`, como en `TaskStore`: incluye las borradas como marcadas para que el borrado llegue al otro lado, y si cambias el título en un lado, gana el cambio más reciente.
   - En `CloudAccount.kt`, manda y recibe `conversaciones` junto a `tareas` y `gastos`, y sube los cambios unos segundos después de guardar, renombrar o borrar una conversación.
3. **Web:**
   - En `src/app/api/app/sync/route.ts`, guarda y devuelve `conversaciones` como ya se hace con tareas y gastos.
   - En "Mi espacio" agrega la pestaña **Conversaciones**, entre Gastos y Ajustes, con el ícono `Forum` de la app (Material Rounded, en `icono.tsx`).
   - La pestaña muestra una lista con las más recientes primero (título, fecha, de dónde se guardó y cuántos mensajes tiene) y un buscador por palabras.
   - Al abrir una conversación, se ve como un chat: tus mensajes a la derecha y los de Even a la izquierda, con los colores del tema de Mi espacio. Arriba hay botones para cambiarle el nombre, copiarla como texto y borrarla (con confirmación).
   - Si no tienes conversaciones, muestra un mensaje amable: «Dile a Even "guarda esta conversación" y aparecerá aquí».

**D · Destinatario:** yo y cualquier estudiante que use a Even y quiera volver a leer sus conversaciones guardadas desde el computador.

**L · Límites:**
- Solo se sincronizan las conversaciones que tú guardaste a propósito. Nada de guardar todo lo que hablas.
- No cambies cómo se sincronizan las tareas y los gastos, ni las otras pestañas.
- Aún no agregues el chat con Even en la web: eso es el paso 2.
- Usa solo el stack del proyecto (Next.js, Supabase, Vercel). Las claves secretas van en .env.local y en Vercel, nunca en el código.
- No mandes las conversaciones a ningún otro servicio.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Guardo una conversación en la app, abro "Mi espacio" → Conversaciones y aparece en menos de un minuto (o al tocar «Traer lo último de la app»).
- Le cambio el nombre o la borro en la web, y en la app también cambia o desaparece.
- Nadie más puede ver mis conversaciones.
- Al terminar: verifica con npm run build y con `gradlew assembleDebug`, haz commit con un mensaje corto en español y git push de la web. Explícame en 2 líneas qué cambió y cómo instalar la app nueva en mi celular.

**Siguientes pasos:**
- Paso 2: un chat con Even dentro de Conversaciones para pedirle que resuma, busque y revise lo que hablamos.
