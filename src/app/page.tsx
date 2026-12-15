import type { ReactNode } from "react";
import { producto } from "@/content/producto";

function Titulo({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  return (
    <div className="mb-10">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">{etiqueta}</p>
      <h2 className="text-3xl font-bold md:text-4xl">{children}</h2>
    </div>
  );
}

export default function Home() {
  const { vistaGafas } = producto;

  return (
    <div className="fondo-hud relative flex min-h-screen flex-col overflow-hidden">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-xl font-bold tracking-tight">
          SmartGlasses <span className="brillo text-accent">AI</span>
        </span>
        <nav className="flex items-center gap-2">
          <a
            href="#app"
            className="hidden rounded-full px-4 py-2 text-sm font-semibold text-muted transition hover:text-foreground sm:block"
          >
            La app
          </a>
          <a
            href="#como-funciona"
            className="rounded-full border border-border px-5 py-2 text-sm font-semibold text-muted transition hover:border-accent hover:text-foreground"
          >
            Cómo funciona
          </a>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6">
        {/* Portada */}
        <section className="grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col items-start gap-6">
            <span className="rounded-full border border-accent/40 bg-accent/10 px-4 py-1 text-sm font-medium text-accent-soft">
              {producto.etiqueta}
            </span>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              {producto.titulo}
            </h1>
            <p className="max-w-xl text-lg text-muted">{producto.subtitulo}</p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#app"
                className="rounded-full bg-accent px-7 py-3 text-lg font-bold text-night shadow-lg shadow-accent/30 transition hover:scale-[1.03]"
              >
                {producto.botonPrincipal}
              </a>
              <a
                href="#como-funciona"
                className="rounded-full border border-border px-7 py-3 text-lg font-semibold transition hover:border-accent"
              >
                {producto.botonSecundario}
              </a>
            </div>
          </div>

          {/* Vista de gafas */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 rounded-[3rem] bg-accent/20 blur-3xl" aria-hidden />
            <div className="relative rounded-[2rem] border border-accent/30 bg-night/90 p-7 shadow-2xl">
              <div className="mb-6 flex items-center justify-between text-xs text-muted">
                <span>👓 Vista de gafas</span>
                <span className="flex items-center gap-2 text-accent-soft">
                  <span className="latido h-2 w-2 rounded-full bg-accent" />
                  {vistaGafas.estado}
                </span>
              </div>
              <p className="mb-4 text-muted">{vistaGafas.pedido}</p>
              <p className="brillo text-xl font-semibold leading-snug text-accent-soft md:text-2xl">
                {vistaGafas.respuesta}
              </p>
              <div className="mt-6 flex items-end gap-1" aria-hidden>
                {[3, 6, 9, 5, 8, 4, 7, 3, 6, 9, 5, 3].map((h, i) => (
                  <span key={i} className="w-1.5 rounded-full bg-accent/70" style={{ height: `${h * 3}px` }} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* El problema */}
        <section className="py-12">
          <div className="rounded-3xl border border-border bg-card/70 p-8 md:p-12">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">El problema</p>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">{producto.problema.titulo}</h2>
            <p className="max-w-3xl text-lg text-muted">{producto.problema.texto}</p>
          </div>
        </section>

        {/* Cómo funciona */}
        <section id="como-funciona" className="scroll-mt-8 py-16">
          <Titulo etiqueta="Cómo funciona">Hablas, Even lo resuelve</Titulo>
          <div className="grid gap-6 md:grid-cols-3">
            {producto.pasos.map((paso, i) => (
              <div key={paso.titulo} className="rounded-2xl border border-border bg-card p-7">
                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-lg font-bold text-night">
                  {i + 1}
                </span>
                <h3 className="mb-2 text-xl font-semibold">{paso.titulo}</h3>
                <p className="text-muted">{paso.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Lo que ya hace la app */}
        <section id="app" className="scroll-mt-8 py-16">
          <Titulo etiqueta="Ya funciona en Android">Lo que Even ya hace hoy</Titulo>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {producto.funciones.map((f) => (
              <div
                key={f.titulo}
                className="rounded-2xl border border-border bg-card p-6 transition hover:border-accent/60"
              >
                <span className="mb-3 block text-3xl" aria-hidden>
                  {f.icono}
                </span>
                <h3 className="mb-1 text-lg font-semibold">{f.titulo}</h3>
                <p className="text-muted">{f.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Beneficios */}
        <section className="py-16">
          <Titulo etiqueta="Por qué usarlo">Menos pantalla, más tú</Titulo>
          <div className="grid gap-6 md:grid-cols-3">
            {producto.beneficios.map((b) => (
              <div key={b.titulo} className="border-l-2 border-accent pl-5">
                <h3 className="mb-2 text-xl font-semibold">{b.titulo}</h3>
                <p className="text-muted">{b.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* La visión */}
        <section className="py-16">
          <Titulo etiqueta="La visión">Del celular a unas gafas que piensan solas</Titulo>
          <ol className="grid gap-6 md:grid-cols-3">
            {producto.vision.map((v, i) => (
              <li
                key={v.etapa}
                className={`rounded-2xl border p-7 ${
                  i === 0 ? "border-accent bg-accent/10" : "border-border bg-card"
                }`}
              >
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">{v.etapa}</p>
                <h3 className="mb-2 text-xl font-semibold">{v.titulo}</h3>
                <p className="text-muted">{v.texto}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Preguntas frecuentes */}
        <section className="py-16">
          <Titulo etiqueta="Preguntas frecuentes">Lo que más nos preguntan</Titulo>
          <div className="flex flex-col gap-3">
            {producto.preguntas.map((p) => (
              <details key={p.pregunta} className="group rounded-2xl border border-border bg-card p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold">
                  {p.pregunta}
                  <span className="ml-4 text-accent transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-muted">{p.respuesta}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-col gap-2 border-t border-border px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 {producto.nombre}</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
