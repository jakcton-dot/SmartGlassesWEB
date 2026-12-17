"use client";

import posthog from "posthog-js";
import type { ReactNode } from "react";
import { Encabezado } from "./encabezado";
import Logo from "../logo";
import type { Nube } from "./simulador";
import {
  coloresApp,
  encabezados,
  coloresGafas,
  posGafas,
  soloEnLaApp,
  tamGafas,
  temas,
  voces,
  type Ajustes,
} from "./datos";

// Pestaña "Ajustes": solo lo que cambia algo en la demo (como SettingsScreen.kt).
export default function PantallaAjustes({
  ajustes,
  cambiar,
  nube,
}: {
  ajustes: Ajustes;
  cambiar: (cambio: Partial<Ajustes>) => void;
  nube: Nube;
}) {
  const voz = voces.find((v) => v.id === ajustes.vozFavorita) ?? voces[0];
  const oscuro = ajustes.tema !== "claro";
  return (
    <div className="sim-scroll sim-fondo flex h-full flex-col gap-3 overflow-y-auto px-3 pt-2 pb-4">
      <Encabezado titulo="Ajustes" subtitulo="Personaliza a Even y la app" />

      {/* ¿Se guardan en tu cuenta? */}
      {nube === "demo" ? (
        <a href="/sign-in" className="sim-card flex items-center gap-2 px-3 py-2.5 text-xs">
          <span aria-hidden className="sim-emoji">🔒</span>
          <span className="flex-1">
            <span className="block font-semibold">Guarda tus ajustes</span>
            <span className="sim-muted">Entra con tu cuenta y quedan guardados.</span>
          </span>
          <span className="sim-primary-text font-semibold">Entrar</span>
        </a>
      ) : (
        <p className="sim-card flex items-center gap-2 px-3 py-2 text-xs" role="status">
          <span aria-hidden className="sim-emoji">{nube === "error" ? "⚠️" : "☁️"}</span>
          {nube === "guardando"
            ? "Guardando…"
            : nube === "error"
              ? "No se pudo guardar. Intenta de nuevo."
              : "Guardado en tu cuenta"}
        </p>
      )}

      <Tarjeta emoji="🗣" titulo="VOZ DE EVEN">
        <p className="text-sm">Tu voz favorita</p>
        <div className="flex flex-wrap gap-1.5">
          {voces.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={ajustes.vozFavorita === v.id}
              onClick={() => {
                if (ajustes.vozFavorita !== v.id) posthog.capture("voz_elegida", { voz: v.nombre });
                cambiar({ vozFavorita: v.id });
              }}
              className="sim-chip px-2.5 py-1 text-xs"
            >
              {v.nombre}
            </button>
          ))}
        </div>
        <p className="sim-muted text-[11px]">
          {voz.nombre}: {voz.como}. En la app de Android, Even te habla con esta voz.
        </p>
      </Tarjeta>

      <Tarjeta emoji="🎨" titulo="APARIENCIA">
        <p className="text-sm">Tema</p>
        <div className="flex flex-wrap gap-1.5">
          {temas.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={ajustes.tema === t.id}
              onClick={() => cambiar({ tema: t.id })}
              className="sim-chip px-2.5 py-1 text-xs"
            >
              {t.nombre}
            </button>
          ))}
        </div>
        <p className="text-sm">Encabezados</p>
        <div className="flex flex-wrap gap-2">
          {encabezados.map((e) => {
            const activo = ajustes.encabezado === e.id;
            return (
              <button
                key={e.id}
                type="button"
                onClick={() => cambiar({ encabezado: e.id })}
                aria-label={e.nombre}
                aria-pressed={activo}
                title={e.nombre}
                className={`h-7 w-7 rounded-full transition ${activo ? "sim-punto-activo" : ""}`}
                style={{
                  background: `linear-gradient(135deg, ${e.a ?? "var(--s-primary)"}, ${e.b ?? "color-mix(in srgb, var(--s-primary) 62%, black)"})`,
                }}
              />
            );
          })}
        </div>
        <p className="sim-muted -mt-1 text-[11px]">
          {encabezados.find((e) => e.id === ajustes.encabezado)?.nombre}
        </p>
        <p className="text-sm">Color de la app</p>
        <div className="flex gap-2.5">
          {coloresApp.map((c) => (
            <Punto
              key={c.id}
              nombre={c.nombre}
              color={oscuro ? c.oscuro : c.claro}
              activo={ajustes.color === c.id}
              onClick={() => cambiar({ color: c.id })}
            />
          ))}
        </div>
      </Tarjeta>

      <Tarjeta emoji="👓" titulo="TEXTO DE LAS GAFAS">
        <p className="text-sm">Tamaño del texto</p>
        <Opciones
          opciones={tamGafas}
          actual={ajustes.gafasTam}
          elegir={(id) => cambiar({ gafasTam: id })}
        />
        <p className="text-sm">Posición</p>
        <Opciones opciones={posGafas} actual={ajustes.gafasPos} elegir={(id) => cambiar({ gafasPos: id })} />
        <p className="text-sm">Color</p>
        <div className="flex gap-2.5">
          {coloresGafas.map((c) => (
            <Punto
              key={c.id}
              nombre={c.nombre}
              color={c.color}
              activo={ajustes.gafasColor === c.id}
              onClick={() => cambiar({ gafasColor: c.id })}
            />
          ))}
        </div>
        <p className="sim-muted sim-emoji text-[11px]">Míralo en la pestaña 👓 Gafas.</p>
      </Tarjeta>

      <Tarjeta emoji="📱" titulo="MÁS EN LA APP DE ANDROID">
        <ul className="flex flex-col gap-2.5">
          {soloEnLaApp.map((o) => (
            <li key={o.titulo} className="flex items-start gap-2.5">
              <span aria-hidden className="sim-emoji">{o.icono}</span>
              <span className="flex-1">
                <span className="block text-sm">{o.titulo}</span>
                <span className="sim-muted block text-[11px] leading-snug">{o.texto}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="sim-etiqueta self-start rounded-full px-2.5 py-1 text-[11px] font-semibold">
          Disponible en la app de Android
        </p>
      </Tarjeta>

      <Tarjeta emoji="ℹ️" titulo="ACERCA DE">
        <div className="flex items-center gap-3">
          <Logo tam={48} />
          <div className="min-w-0">
            <p className="text-sm font-semibold">SmartGlasses AI</p>
            <p className="sim-muted text-[11px]">Prototipo 1 · Even</p>
          </div>
        </div>
        <p className="sim-muted text-[11px] leading-snug">
          Tu asistente de voz para las gafas: te responde sin que saques el celular.
        </p>
      </Tarjeta>
    </div>
  );
}

function Tarjeta({ emoji, titulo, children }: { emoji?: string; titulo: string; children: ReactNode }) {
  return (
    <section className="sim-card flex flex-col gap-2.5 p-4">
      <p className="sim-primary-text text-[11px] font-bold tracking-wide">
        {emoji && <span className="sim-emoji">{emoji} </span>}
        {titulo}
      </p>
      {children}
    </section>
  );
}

function Opciones<T extends string>({
  opciones,
  actual,
  elegir,
}: {
  opciones: { id: T; nombre: string }[];
  actual: T;
  elegir: (id: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {opciones.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={actual === o.id}
          onClick={() => elegir(o.id)}
          className="sim-chip min-w-10 px-2.5 py-1 text-xs"
        >
          {o.nombre}
        </button>
      ))}
    </div>
  );
}

function Punto({
  nombre,
  color,
  activo,
  onClick,
}: {
  nombre: string;
  color: string;
  activo: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={nombre}
      aria-pressed={activo}
      title={nombre}
      className={`h-7 w-7 rounded-full transition ${activo ? "sim-punto-activo" : ""}`}
      style={{ background: color }}
    />
  );
}
