import type { CSSProperties, ReactNode } from "react";
import { producto } from "@/content/producto";
import VistaGafas from "./vista-gafas";
import Animaciones from "./animaciones";
import PuntosSecciones from "./puntos-secciones";
import LineaVision from "./linea-vision";
import CelularNotificaciones from "./celular-notificaciones";
import Simulador from "./simulador/simulador";
import BotonCuenta from "./boton-cuenta";
import Logo from "./logo";
import Buzon from "./buzon/buzon";
import AgenteVoz from "./agente-voz";
import {
  DibujoGafasTexto,
  DibujoIA,
  DibujoVoz,
  IconoDiana,
  IconoMano,
  IconoReloj,
} from "./dibujos";

// Un dibujo por cada paso de "Cómo funciona", en el mismo orden.
const dibujosPasos = [DibujoVoz, DibujoIA, DibujoGafasTexto];
// Un ícono por cada beneficio de "Por qué usarlo", en el mismo orden.
const iconosBeneficios = [IconoDiana, IconoMano, IconoReloj];

// Las secciones de la página, en orden. Los puntitos del lado salen de esta lista.
const secciones = [
  { id: "inicio", nombre: "Inicio" },
  { id: "problema", nombre: "El problema" },
  { id: "como-funciona", nombre: "Cómo funciona" },
  { id: "app", nombre: "La app" },
  { id: "prueba", nombre: "Pruébala aquí" },
  { id: "ideas", nombre: "Buzón de ideas" },
  { id: "beneficios", nombre: "Por qué usarlo" },
  { id: "vision", nombre: "La visión" },
  { id: "preguntas", nombre: "Preguntas" },
];

// Cada sección ocupa toda la pantalla y la página se acomoda en ella al deslizar.
function Seccion({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className="seccion flex min-h-svh w-full flex-col justify-center py-24"
    >
      {children}
    </section>
  );
}

// Marca un elemento para que aparezca subiendo al llegar a su sección.
// "orden" le da un pequeño retraso para que las tarjetas salgan una tras otra.
function aparecer(orden = 0) {
  return {
    "data-aparecer": "",
    style: { "--orden": orden } as CSSProperties,
  };
}

function Titulo({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  return (
    <div className="mb-14" {...aparecer(0)}>
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-accent">{etiqueta}</p>
      <h2 className="text-3xl font-semibold tracking-tight md:text-[2.75rem] md:leading-tight">{children}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <div className="fondo-elegante relative flex min-h-screen flex-col overflow-x-clip">
      <Animaciones />
      <PuntosSecciones secciones={secciones} />
      <AgenteVoz />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 sm:pl-20 sm:pr-8 xl:pl-24">
        {/* Portada (con el menú de arriba) */}
        <section id="inicio" className="seccion flex min-h-svh w-full flex-col">
          <header className="flex w-full items-center justify-between py-6">
            <span className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
              <Logo tam={32} decorativo />
              <span>
                SmartGlasses <span className="font-normal text-accent">AI</span>
              </span>
            </span>
            <nav className="flex items-center gap-2">
              <a
                href="#app"
                className="hidden rounded-full px-4 py-2 text-sm font-medium text-muted transition hover:text-foreground sm:block"
              >
                La app
              </a>
              <a
                href="#como-funciona"
                className="hidden rounded-full px-4 py-2 text-sm font-medium text-muted transition hover:text-foreground sm:block"
              >
                Cómo funciona
              </a>
              <BotonCuenta />
            </nav>
          </header>

          <div className="grid flex-1 items-center gap-12 py-4 md:grid-cols-2">
            <div className="flex flex-col items-start gap-6">
              <span
                className="entrada inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm text-muted"
                style={{ "--orden": 0 } as CSSProperties}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                {producto.etiqueta}
              </span>
              <h1
                className="entrada text-4xl font-semibold leading-[1.08] tracking-tight md:text-[4rem]"
                style={{ "--orden": 1 } as CSSProperties}
              >
                {producto.titulo}
              </h1>
              <p className="entrada max-w-lg text-lg leading-relaxed text-muted" style={{ "--orden": 2 } as CSSProperties}>
                {producto.subtitulo}
              </p>
              <div className="entrada mt-2 flex flex-wrap gap-3" style={{ "--orden": 3 } as CSSProperties}>
                <a
                  href="#app"
                  className="rounded-full bg-accent px-7 py-3 font-medium text-night transition hover:bg-accent-soft"
                >
                  {producto.botonPrincipal}
                </a>
                <a
                  href="#como-funciona"
                  className="rounded-full border border-border px-7 py-3 font-medium transition hover:border-muted"
                >
                  {producto.botonSecundario}
                </a>
              </div>
            </div>

            {/* Vista de gafas: escenas POV que cambian solas */}
            <div className="entrada" style={{ "--orden": 2 } as CSSProperties}>
              <VistaGafas />
            </div>
          </div>

          <a
            href="#problema"
            className="entrada mx-auto mb-5 flex flex-col items-center gap-1 text-xs tracking-widest text-muted uppercase transition hover:text-foreground"
            style={{ "--orden": 5 } as CSSProperties}
          >
            Desliza
            <span className="rebote text-base" aria-hidden>
              ↓
            </span>
          </a>
        </section>

        {/* El problema */}
        <Seccion id="problema">
          <div className="grid items-center gap-10 md:grid-cols-[1.15fr_1fr]">
            <div className="rounded-3xl border border-border bg-card/40 p-8 md:p-12" {...aparecer(0)}>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-accent">El problema</p>
              <h2 className="mb-5 text-3xl font-semibold tracking-tight md:text-5xl md:leading-tight">{producto.problema.titulo}</h2>
              <p className="max-w-3xl text-lg leading-relaxed text-muted md:text-xl">{producto.problema.texto}</p>
            </div>

            <div className="flex flex-col items-center gap-8">
              {/* Celular al que le llegan notificaciones */}
              <div {...aparecer(1)}>
                <CelularNotificaciones notificaciones={producto.problema.notificaciones} />
              </div>

              {/* Comparación: 4 pasos sin Even contra 1 paso con Even */}
              <div className="flex w-full flex-col gap-4">
                <div {...aparecer(2)}>
                  <p className="mb-3 text-sm text-muted">
                    Sin Even · {producto.problema.sinEven.length} pasos
                  </p>
                  <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2 text-sm">
                    {producto.problema.sinEven.map((paso, i) => (
                      <li key={paso} className="flex items-center gap-1.5" {...aparecer(i + 3)}>
                        {i > 0 && (
                          <span aria-hidden className="text-muted">
                            →
                          </span>
                        )}
                        <span className="rounded-full border border-border px-3 py-1.5 text-foreground/75">
                          {paso}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div {...aparecer(7)}>
                  <p className="mb-3 text-sm text-accent">Con Even · 1 paso</p>
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent/50 px-4 py-2 font-medium text-foreground">
                    🗣 {producto.problema.conEven}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Seccion>

        {/* Cómo funciona */}
        <Seccion id="como-funciona">
          <Titulo etiqueta="Cómo funciona">Hablas, Even lo resuelve</Titulo>
          <div className="grid gap-6 md:grid-cols-3 md:gap-10">
            {producto.pasos.map((paso, i) => {
              const Dibujo = dibujosPasos[i];
              return (
                <div
                  key={paso.titulo}
                  className="relative rounded-2xl border border-border bg-card/40 p-7"
                  {...aparecer(i + 1)}
                >
                  {Dibujo && (
                    <div className="mb-6 flex h-24 items-center justify-center rounded-xl bg-white/[0.02]">
                      <Dibujo />
                    </div>
                  )}
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/50 text-sm text-accent">
                      {i + 1}
                    </span>
                    <h3 className="text-xl font-medium">{paso.titulo}</h3>
                  </div>
                  <p className="leading-relaxed text-muted">{paso.texto}</p>

                  {/* Flecha punteada hacia el siguiente paso (solo en computador) */}
                  {i < producto.pasos.length - 1 && (
                    <svg
                      aria-hidden
                      viewBox="0 0 40 12"
                      className="absolute top-[4.45rem] -right-[2.35rem] hidden w-8 text-muted/50 md:block"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                    >
                      <path className="anim-flujo" d="M2 6 H32" />
                      <path d="M28 1 L34 6 L28 11" />
                    </svg>
                  )}
                </div>
              );
            })}
          </div>
        </Seccion>

        {/* Lo que ya hace la app */}
        <Seccion id="app">
          <Titulo etiqueta="Ya funciona en Android">Lo que Even ya hace hoy</Titulo>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {producto.funciones.map((f, i) => (
              <div
                key={f.titulo}
                className="rounded-2xl border border-border bg-card/40 p-6 transition-colors duration-500 hover:border-muted/40"
                {...aparecer(i + 1)}
              >
                <span className="mb-4 block text-2xl" aria-hidden>
                  {f.icono}
                </span>
                <h3 className="mb-1.5 text-base font-medium">{f.titulo}</h3>
                <p className="text-sm leading-relaxed text-muted">{f.texto}</p>
              </div>
            ))}
          </div>
        </Seccion>

        {/* Simulador de la app */}
        <Seccion id="prueba">
          <div className="grid items-center gap-12 md:grid-cols-[1fr_auto]">
            <div className="max-w-md">
              <Titulo etiqueta="Pruébala aquí">Usa Even sin instalar nada</Titulo>
              <p className="mb-6 text-lg leading-relaxed text-muted" {...aparecer(1)}>
                Este celular recrea la app de Android. Toca las pestañas, pregúntale algo a Even,
                anota tus tareas y gastos, y pídele que te guíe hasta el estadio.
              </p>
              <span
                className="mb-8 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-sm text-muted"
                {...aparecer(2)}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                Demo · respuestas de ejemplo
              </span>
              <ul className="flex flex-col gap-3 text-muted" {...aparecer(3)}>
                <li>✦ <span className="text-foreground">Even:</span> toca una pregunta de ejemplo.</li>
                <li>☑ <span className="text-foreground">Tareas:</span> agrega, tacha y ponles fecha.</li>
                <li>💰 <span className="text-foreground">Gastos:</span> mira cuánto te queda de la mesada.</li>
                <li>👓 <span className="text-foreground">Gafas:</span> respuestas y navegación en el cristal.</li>
                <li>⚙ <span className="text-foreground">Ajustes:</span> cambia el tema, los colores y los encabezados.</li>
              </ul>
            </div>
            <div {...aparecer(2)}>
              <Simulador />
            </div>
          </div>
        </Seccion>

        {/* Buzón de ideas (se guarda en Supabase) */}
        <Seccion id="ideas">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="max-w-md">
              <Titulo etiqueta="Buzón de ideas">¿Qué te gustaría que hiciera Even?</Titulo>
              <p className="text-lg leading-relaxed text-muted" {...aparecer(1)}>
                SmartGlasses AI se construye con ideas de estudiantes como tú. Cuéntanos qué función
                te sirve, qué cambiarías del diseño o si algo no funciona.
              </p>
            </div>
            <div {...aparecer(2)}>
              <Buzon />
            </div>
          </div>
        </Seccion>

        {/* Beneficios */}
        <Seccion id="beneficios">
          <Titulo etiqueta="Por qué usarlo">Menos pantalla, más tú</Titulo>
          <div className="grid gap-8 md:grid-cols-3">
            {producto.beneficios.map((b, i) => {
              const Icono = iconosBeneficios[i];
              return (
                <div
                  key={b.titulo}
                  className="rounded-2xl border border-border bg-card/40 p-7 transition-colors duration-500 hover:border-muted/40"
                  {...aparecer(i + 1)}
                >
                  {Icono && (
                    <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-white/[0.02]">
                      <Icono />
                    </div>
                  )}
                  <p className="mb-2 text-xs font-medium uppercase tracking-[0.22em] text-accent">
                    {b.destacado}
                  </p>
                  <h3 className="mb-2 text-2xl font-medium tracking-tight">{b.titulo}</h3>
                  <p className="text-lg leading-relaxed text-muted">{b.texto}</p>
                </div>
              );
            })}
          </div>
        </Seccion>

        {/* La visión */}
        <Seccion id="vision">
          <Titulo etiqueta="La visión">Del celular a unas gafas que piensan solas</Titulo>
          <LineaVision etapas={producto.vision} />
        </Seccion>

        {/* Preguntas frecuentes (con el pie de página al final) */}
        <section id="preguntas" className="seccion flex min-h-svh w-full flex-col pt-24">
          <div className="flex flex-1 flex-col justify-center">
            <Titulo etiqueta="Preguntas frecuentes">Lo que más nos preguntan</Titulo>
            <div className="flex flex-col gap-3">
              {producto.preguntas.map((p, i) => (
                <details
                  key={p.pregunta}
                  className="group rounded-2xl border border-border bg-card/40 p-6 transition-colors duration-500 open:border-muted/40"
                  {...aparecer(i + 1)}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">
                    {p.pregunta}
                    <span className="ml-4 font-light text-muted transition duration-300 group-open:rotate-45 group-open:text-accent">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted">{p.respuesta}</p>
                </details>
              ))}
            </div>
          </div>

          <footer className="mt-16 flex w-full flex-col gap-2 border-t border-border py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <span className="flex items-center gap-2">
              <Logo tam={20} decorativo className="opacity-80" />© 2026 {producto.nombre}
            </span>
            <span>Hecho en NEXT</span>
          </footer>
        </section>
      </main>
    </div>
  );
}
