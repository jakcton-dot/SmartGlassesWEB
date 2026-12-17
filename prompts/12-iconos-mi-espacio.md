## Prompt del coding agent · Íconos simples en "Mi espacio", como los de la app

**P · Persona:** Actúa como diseñador de interfaces que cuida que la web y la app se vean como un mismo producto.

**I · Instrucciones:**
1. En "Mi espacio" (`src/app/mi-espacio/`), cambia todos los emojis por íconos simples de línea, los mismos que usa la app: los **Material Icons "Rounded"** de Google (ver `AppIcons.kt` en la app de Android).
2. Crea un componente `Icono` en la web que dibuje cada ícono como SVG dentro del proyecto (sin cargar nada de afuera). Debe tomar el color del texto o el que se le pase.
3. Usa los mismos íconos que la app:
   - **Pestañas:** Tareas → `TaskAlt`, Gastos → `AccountBalanceWallet`, Ajustes → `Settings`, Ideas → `Lightbulb`.
   - **Categorías de gastos** (como `categoryIcons`): Comida → `Restaurant`, Salidas → `Celebration`, Transporte → `DirectionsBus`, Tecnología → `Devices`, Ropa → `Checkroom`, Colegio → `School`, Suscripciones → `Subscriptions`, Regalos → `CardGiftcard`, Otros y categorías propias → `LocalOffer`, Ingreso → `Payments`.
   - **Otros:** "Traer lo último de la app" → `Sync`, "Sincronizado con la app" y "App conectada" → `Smartphone`, fecha de una tarea → `Event`, editar → `Edit`, borrar → `Close`, marcar tarea hecha → `Check`.
4. En los gastos y en la tarjeta "App conectada", pon el ícono dentro de un círculo suave del color de la categoría, como `IconBadge` en la app (fondo del color al 16 % y el ícono del color).
5. En los chips para elegir categoría, el ícono va pequeño a la izquierda del nombre.

**D · Destinatario:** yo y cualquier estudiante que use "Mi espacio", para que se sienta igual que la app SmartGlasses AI.

**L · Límites:**
- Solo cambia los emojis de "Mi espacio". No cambies la portada, el simulador, el buzón ni la app de Android.
- No cambies cómo funcionan las tareas, los gastos, los ajustes ni la sincronización.
- Usa solo el stack del proyecto: nada de servicios nuevos ni fuentes de íconos externas.
- Que los botones con solo ícono sigan teniendo su nombre para lectores de pantalla.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Abro "Mi espacio" en el link y no veo ningún emoji: las pestañas, los gastos, los chips y las tarjetas tienen íconos de línea como los de la app.
- Cada categoría de gasto tiene su ícono en un círculo de su color.
- Se ve bien con el tema claro y el oscuro, en computador y en celular.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
