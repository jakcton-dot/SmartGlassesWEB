# Progreso del producto

Las skills de cada capa actualizan este archivo. Escribe `/mi-progreso` para ver dónde vas.

- [x] Capa 0 · La idea — `/ficha-de-producto`
- [x] Capa 1 · Mi producto en internet — `/capa-1-mi-landing`
- [x] Capa 2 · Cuentas de usuario (WorkOS) — `/capa-2-cuentas`
- [x] Pantalla principal (tiempo de producto) — `/coding-agent`
- [x] Capa 3 · Datos reales (Supabase) — `/capa-3-datos`
- [x] Capa 4 · Métricas (PostHog) — `/capa-4-metricas`
- [x] Capa 5 · Agente de voz (ElevenLabs) — `/capa-5-voz`
- [ ] Pitch — `/pitch`

## Link publicado

https://smart-glasses-web.vercel.app

## Prompts

Cada idea pasa por `/coding-agent` y su prompt queda en la carpeta `prompts/`.

## Notas


- Capa 3 · Extra: buzón de ideas guardado en Supabase (tabla `ideas`, cada quien ve solo las suyas).
- Extra: tareas y gastos sincronizados con la app de Android (conexión de la app en `/app/conectar`, tablas `tareas`, `gastos` y `app_sesiones`).
- Extra: "Mi espacio" (`/mi-espacio`): tareas, gastos, ajustes e ideas con el diseño de la app; el botón de arriba dice "Mi espacio" al entrar.
- Extra: pestaña "Conversaciones" en Mi espacio: las conversaciones guardadas con Even se sincronizan con la app (tabla `conversaciones`). Siguiente: chat con Even para resumirlas (con la Capa 5).
- Capa 4: PostHog cuenta visitas y clics (sin grabar pantalla ni mandar textos). Gráficas: "Visitantes: Android vs. Apple" y "Voz favorita de Even" (evento `voz_elegida`).
- Capa 5: agente de voz Even (ElevenLabs) en la portada, con tope de 120 s y solo desde el link publicado. Textos en `agente/`.
