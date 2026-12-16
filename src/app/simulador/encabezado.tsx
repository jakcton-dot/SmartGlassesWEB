import type { ReactNode } from "react";

// Encabezado grande con degradado y círculos decorativos (como HeroBanner en Decor.kt).
// Los colores salen de Ajustes → Apariencia → Encabezados.
export function Encabezado({
  titulo,
  antetitulo,
  subtitulo,
  compacto = false,
  children,
}: {
  titulo: string;
  antetitulo?: string;
  subtitulo?: string;
  compacto?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`sim-banner relative shrink-0 overflow-hidden ${compacto ? "rounded-[18px] p-3.5" : "rounded-[22px] p-4"}`}>
      <span className="sim-banner-circulo -top-10 -right-8 h-32 w-32 opacity-[0.10]" aria-hidden />
      <span className="sim-banner-circulo -right-2 -bottom-12 h-24 w-24 opacity-[0.07]" aria-hidden />
      <div className="relative">
        {antetitulo && (
          <p className="mb-0.5 text-[10px] font-semibold tracking-wide text-white/80" suppressHydrationWarning>
            {antetitulo}
          </p>
        )}
        <p className={`font-semibold text-white ${compacto ? "text-lg" : "text-2xl"}`}>{titulo}</p>
        {subtitulo && <p className="text-xs text-white/85">{subtitulo}</p>}
        {children}
      </div>
    </div>
  );
}

// Botón-píldora blanco translúcido para usar encima del encabezado (como BannerChip).
export function ChipEncabezado({
  children,
  onClick,
  activo = false,
  etiqueta,
}: {
  children: ReactNode;
  onClick: () => void;
  activo?: boolean;
  etiqueta?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={etiqueta}
      className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] whitespace-nowrap text-white transition ${
        activo ? "bg-white/30" : "bg-white/15 hover:bg-white/25"
      }`}
    >
      {children}
    </button>
  );
}

// Barra de avance blanca sobre el degradado.
export function BarraEncabezado({ avance, alerta = false }: { avance: number; alerta?: boolean }) {
  return (
    <div className="mt-2.5 h-1.5 w-full rounded-full bg-white/20">
      <div
        className={`h-full rounded-full transition-[width] duration-500 ${alerta ? "bg-[#FF8A80]" : "bg-white"}`}
        style={{ width: `${Math.max(1, Math.min(100, avance * 100))}%` }}
      />
    </div>
  );
}
