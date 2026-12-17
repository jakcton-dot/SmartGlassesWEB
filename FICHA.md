# Ficha del producto: SmartGlasses AI

## La frase
SmartGlasses AI es un asistente de voz para unas gafas conectadas al celular, para estudiantes y personas que necesitan tener las manos libres, que les permite revisar mensajes, resumir correos, guardar recordatorios y orientarse en lugares que no conocen, sin sacar el teléfono ni perder la concentración.

## El problema
Para revisar un correo del colegio, traducir un texto, ver una notificación o anotar una tarea hay que sacar el celular, desbloquearlo y navegar entre varias apps. Cada vez que pasa, se pierde la concentración y uno termina distraído en la pantalla.

## Para quién es
Primero para mí: un estudiante de colegio que quiere organizar sus tareas y ser más productivo sin distraerse con el celular. Después, para otros estudiantes, personas con dificultades visuales y personas que necesitan las manos libres.

## La acción principal (función estrella del MVP)
La página web es para conocer el producto y probarlo: la persona entra con Google y arma su propia **vista de gafas** (tema, tamaño, posición y color del texto) y elige su **voz favorita** de la IA. Todo queda guardado en su cuenta.

La app de Android (asistente "Even") ya existe y hace mucho más; la página la presenta.

## Pantallas (del boceto)
1. Lo que ve alguien al entrar: qué es SmartGlasses AI, cómo funciona y todo lo que ya hace la app de Android.
2. La acción principal: su espacio, con la vista previa de gafas y las voces para probar.
3. Qué pasa después: su vista queda guardada y puede dejar una idea en el buzón de ideas.

## Cómo usa cada herramienta
- **Landing (GitHub + Vercel):** presenta SmartGlasses AI, el problema que resuelve, lo que ya hace la app de Android y la visión (funcionar con las gafas Even Realities G2 y, a futuro, unas gafas más baratas).
- **Cuentas (WorkOS):** se entra con la cuenta de Google. Cada persona ve solo lo suyo.
- **Datos (Supabase):** se guardan los ajustes de cada usuario (tema claro u oscuro; vista de gafas: tamaño A-/A/A+, posición arriba/centro/abajo, color verde/cian/blanco/ámbar), su voz favorita y las ideas del buzón.
- **Métricas (PostHog):** cuántos visitantes usan Android y cuántos Apple, y qué voz de la IA eligen más. Sin datos personales.
- **Agente de voz (ElevenLabs):** "Even", un asistente tipo servicio al cliente que responde preguntas sobre SmartGlasses AI.

## Marca
- Nombre: SmartGlasses AI (el asistente se llama Even, "Hola Even")
- Colores: principal #14B8A6 · secundario #0F172A
- Estilo: futurista y minimalista, fondo oscuro y textos que brillan como en la pantalla de unas gafas.

## Ruta por capas
- Capa 1 · Landing: página de información de SmartGlasses AI con la marca turquesa y azul noche.
- Capa 2 · Cuentas: entrar con Google para tener su propio espacio.
- Capa 3 · Datos: guardar ajustes (tema y vista de gafas), voz favorita y buzón de ideas.
- Capa 4 · Métricas: Android vs. Apple y voz favorita.
- Capa 5 · Agente de voz: Even responde preguntas sobre el producto.

## Qué sigue (fuera del MVP)
- Leer y resumir correos, mensajes y notificaciones.
- Guía para orientarse en lugares desconocidos.
- Versión para iPhone.
- Prototipo físico de las gafas que use este software.
- Que todo el procesamiento de la IA esté dentro de las gafas, sin depender del celular.

Ya funciona en mi app de Android: voz de Even (motor del celular o de Gemini, estilos y voces), activación con "Hola Even", tareas y pendientes por voz (con fecha y recomendaciones), traducción, Now Bar, control del celular por Accesibilidad, resumen de notificaciones, consulta de dispositivos Bluetooth y vista de gafas.

## Preguntas que responde el agente de voz
1. ¿Qué es SmartGlasses AI y para qué sirve?
2. ¿Qué puede hacer hoy la app de Android?
3. ¿Necesito comprar unas gafas especiales para usarla?
4. ¿Funciona en iPhone?
5. ¿Qué viene después en el proyecto?
