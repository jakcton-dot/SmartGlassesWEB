"use client";

import { useEffect, useState, useTransition, type FormEvent } from "react";
import { useAuth } from "@workos-inc/authkit-nextjs/components";
import { enviarIdea, misIdeas } from "./acciones";
import { MAX_LETRAS, tiposIdea, type Idea, type TipoIdea } from "./tipos";

const fecha = (iso: string) =>
  new Date(iso).toLocaleDateString("es-CO", { day: "numeric", month: "short" }).replace(".", "");

// Formulario del buzón de ideas + las ideas que tú ya enviaste.
export default function Buzon() {
  const { user, loading } = useAuth();
  const userId = user?.id;
  const [tipo, setTipo] = useState<TipoIdea>("funcion");
  const [texto, setTexto] = useState("");
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [aviso, setAviso] = useState<{ ok: boolean; texto: string } | null>(null);
  const [enviando, empezar] = useTransition();

  // Trae tus ideas cuando entras con tu cuenta.
  useEffect(() => {
    if (!userId) return;
    let vigente = true;
    misIdeas()
      .then((lista) => vigente && setIdeas(lista))
      .catch(() => {});
    return () => {
      vigente = false;
    };
  }, [userId]);

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (texto.trim().length < 3) return;
    empezar(async () => {
      const r = await enviarIdea(tipo, texto);
      if (r.idea) {
        const nueva = r.idea;
        setIdeas((l) => [nueva, ...l]);
        setTexto("");
        setAviso({ ok: true, texto: "¡Gracias! Tu idea llegó al buzón 💡" });
      } else {
        setAviso({ ok: false, texto: r.error ?? "No se pudo enviar." });
      }
    });
  };

  const tarjeta = "rounded-2xl border border-border bg-card/40 p-6";

  if (loading) return <div className={`${tarjeta} h-64`} aria-hidden />;

  if (!user)
    return (
      <div className={`${tarjeta} flex flex-col items-start gap-4`}>
        <p className="text-lg font-medium">Entra para dejar tu idea</p>
        <p className="text-muted">
          Usamos tu cuenta para que cada idea tenga dueño y nadie llene el buzón de basura. Tus ideas solo
          las ves tú y el equipo de SmartGlasses AI.
        </p>
        <a
          href="/sign-in"
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-background transition hover:bg-accent-soft"
        >
          Entrar
        </a>
      </div>
    );

  const quedan = MAX_LETRAS - texto.length;

  return (
    <div className={`${tarjeta} flex flex-col gap-5`}>
      <form onSubmit={enviar} className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Tipo de idea">
          {tiposIdea.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={tipo === t.id}
              onClick={() => setTipo(t.id)}
              className={`rounded-full border px-3 py-1.5 text-sm transition ${
                tipo === t.id
                  ? "border-accent bg-accent/10 text-foreground"
                  : "border-border text-muted hover:text-foreground"
              }`}
            >
              {t.icono} {t.nombre}
            </button>
          ))}
        </div>
        <label htmlFor="idea" className="sr-only">
          Tu idea
        </label>
        <textarea
          id="idea"
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value.slice(0, MAX_LETRAS));
            setAviso(null);
          }}
          rows={4}
          maxLength={MAX_LETRAS}
          placeholder="Me gustaría que Even pudiera…"
          className="resize-none rounded-xl border border-border bg-background/60 px-4 py-3 text-base outline-none transition placeholder:text-muted/70 focus:border-accent"
        />
        <div className="flex items-center gap-3">
          <span className={`text-xs ${quedan < 30 ? "text-accent" : "text-muted"}`}>{quedan} letras</span>
          <button
            type="submit"
            disabled={enviando || texto.trim().length < 3}
            className="ml-auto rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-background transition hover:bg-accent-soft disabled:opacity-40"
          >
            {enviando ? "Enviando…" : "Enviar idea"}
          </button>
        </div>
        {aviso && (
          <p role="status" className={`text-sm ${aviso.ok ? "text-accent" : "text-red-300"}`}>
            {aviso.texto}
          </p>
        )}
      </form>

      {ideas.length > 0 && (
        <div className="border-t border-border pt-4">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-muted">Tus ideas</p>
          <ul className="flex max-h-56 flex-col gap-2.5 overflow-y-auto pr-1">
            {ideas.map((i) => {
              const t = tiposIdea.find((x) => x.id === i.tipo) ?? tiposIdea[0];
              return (
                <li key={i.id} className="flex gap-3 text-sm">
                  <span aria-label={t.nombre}>{t.icono}</span>
                  <span className="min-w-0 flex-1 break-words">{i.texto}</span>
                  <span className="shrink-0 text-xs text-muted" suppressHydrationWarning>
                    {fecha(i.creada)}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
