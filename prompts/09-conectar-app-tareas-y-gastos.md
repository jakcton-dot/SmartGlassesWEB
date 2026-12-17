## Prompt del coding agent · Conectar la app: tareas y gastos sincronizados

**P · Persona:** Actúa como desarrollador full-stack que conecta una app de Android con su página web, cuidando mucho la seguridad.

**I · Instrucciones:**
1. Aplica el paquete de cambios `C:\Users\jacob\Downloads\SmartGlassesAI_Prototipo_1\web-tareas-y-gastos.patch` a la página. Trae: la página privada `/mis-datos` (tareas y gastos), la página `/app/conectar` (la que abre la app para entrar con Google), las rutas `/api/app/sync` y `/api/app/salir`, y los archivos `src/lib/datos.ts` y `src/lib/sesion-app.ts`. No agregues el archivo `prompts/09-…` que trae el paquete (este prompt lo reemplaza).
2. Antes de dejarlo, revisa el código del paquete como si fuera de otra persona: que todo filtre por el `user_id` de la sesión, que la llave del celular se guarde solo como huella (hash), que no haya claves en el código y que nada de Supabase llegue al navegador.
3. Revisa en Supabase que las tablas `tareas`, `gastos` y `app_sesiones` tengan las columnas que usa el código, RLS activo, sin políticas públicas y sin permisos para `anon` ni `authenticated`. Si falta algo, arréglalo.
4. Confirma que los datos que manda la app (`exportForSync` en `TaskStore.kt` y `ExpenseStore.kt`, con fechas en milisegundos) entran bien, y que lo que devuelve la web la app lo entiende (`applyRemote`, fechas ISO).
5. Comprueba que al entrar desde `/app/conectar` sin sesión, después del login de WorkOS vuelvas a `/app/conectar` y no a otra página.
6. En "Mi cuenta" deja el enlace a "Mis tareas y gastos" que trae el paquete.

**D · Destinatario:** yo y cualquier estudiante que use la app SmartGlasses AI con su cuenta de Google y quiera ver sus tareas y gastos también en la web.

**L · Límites:**
- No cambies la portada ni el resto de la página. El rediseño como "Mi espacio" va en el siguiente prompt.
- No cambies el código de la app de Android: solo úsalo como guía.
- Usa solo el stack del proyecto (WorkOS y Supabase). Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Cada persona ve y cambia solo lo suyo. No guardes datos personales que no hagan falta.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En el link, entro con mi cuenta, abro `/mis-datos`, agrego una tarea y un gasto, recargo y siguen ahí.
- En mi celular, en la app: Ajustes → Cuenta → «Iniciar sesión con Google», entro, vuelvo a la app y veo la tarea y el gasto de la web. Lo que agrego en la app aparece en la web.
- Nadie de afuera puede leer las tablas (probado con la clave pública).
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

**Siguiente paso (prompt 10):** convertir `/mis-datos` en "Mi espacio" con el diseño de la app (encabezados con degradado y pestañas Tareas · Gastos · Ajustes · Ideas), y que el botón de arriba diga "Mi espacio" al entrar.
