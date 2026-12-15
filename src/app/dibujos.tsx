import type { CSSProperties, ReactNode } from "react";

// Dibujos de líneas turquesa (SVG) para "Cómo funciona" y "La visión".
// Las animaciones están en globals.css (anim-onda, anim-destello, anim-escribir, anim-flujo).

function Lienzo({
  children,
  titulo,
  caja = "0 0 120 80",
  tam = "h-20",
}: {
  children: ReactNode;
  titulo: string;
  caja?: string;
  tam?: string;
}) {
  return (
    <svg
      viewBox={caja}
      role="img"
      aria-label={titulo}
      className={`dibujo ${tam} w-auto text-accent`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const retraso = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

// Unas gafas: dos lentes, el puente y las patas.
function Gafas({ x = 0, y = 0, escala = 1 }: { x?: number; y?: number; escala?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <rect x="0" y="0" width="34" height="24" rx="9" />
      <rect x="46" y="0" width="34" height="24" rx="9" />
      <path d="M34 9 q6 -6 12 0" />
      <path d="M0 6 l-8 -4" />
      <path d="M80 6 l8 -4" />
    </g>
  );
}

// Una estrellita de IA de 4 puntas.
function Destello({ x, y, tam = 6, d = 0 }: { x: number; y: number; tam?: number; d?: number }) {
  return (
    <path
      className="anim-destello"
      style={retraso(d)}
      d={`M${x} ${y - tam} Q${x} ${y} ${x + tam} ${y} Q${x} ${y} ${x} ${y + tam} Q${x} ${y} ${x - tam} ${y} Q${x} ${y} ${x} ${y - tam}Z`}
      fill="currentColor"
      strokeWidth={0}
    />
  );
}

// Paso 1: un micrófono y una onda de voz que se mueve.
export function DibujoVoz() {
  const barras = [14, 26, 40, 30, 46, 24, 36, 18];
  return (
    <Lienzo titulo="Onda de voz">
      <rect x="8" y="18" width="16" height="30" rx="8" />
      <path d="M2 38 a14 14 0 0 0 28 0" />
      <path d="M16 52 v10 M9 62 h14" />
      {barras.map((alto, i) => (
        <line
          key={i}
          className="anim-onda"
          style={retraso(i * 0.12)}
          x1={44 + i * 10}
          x2={44 + i * 10}
          y1={40 - alto / 2}
          y2={40 + alto / 2}
        />
      ))}
    </Lienzo>
  );
}

// Paso 2: un chip de IA con destellos que se encienden.
export function DibujoIA() {
  return (
    <Lienzo titulo="Chip de inteligencia artificial">
      <rect x="40" y="20" width="40" height="40" rx="8" />
      <rect x="50" y="30" width="20" height="20" rx="4" strokeWidth={2} />
      {[28, 40, 52].map((p) => (
        <g key={p} strokeWidth={2}>
          <path d={`M${p + 20} 20 v-8 M${p + 20} 60 v8`} />
          <path d={`M40 ${p} h-8 M80 ${p} h8`} />
        </g>
      ))}
      <Destello x={22} y={18} d={0} />
      <Destello x={100} y={26} tam={5} d={0.6} />
      <Destello x={96} y={64} d={1.2} />
      <Destello x={24} y={62} tam={4} d={0.9} />
    </Lienzo>
  );
}

// Paso 3: unas gafas con texto que aparece en el lente.
export function DibujoGafasTexto() {
  return (
    <Lienzo titulo="Gafas mostrando una respuesta">
      <Gafas x={20} y={26} />
      <g strokeWidth={2}>
        <line className="anim-escribir" style={retraso(0)} x1="71" x2="94" y1="34" y2="34" />
        <line className="anim-escribir" style={retraso(0.4)} x1="71" x2="88" y1="40" y2="40" />
        <line className="anim-escribir" style={retraso(0.8)} x1="71" x2="91" y1="46" y2="46" />
      </g>
    </Lienzo>
  );
}

// Visión · Hoy: el celular hace todo el trabajo.
export function DibujoCelular() {
  return (
    <Lienzo titulo="Celular">
      <rect x="44" y="6" width="32" height="68" rx="7" />
      <path d="M55 12 h10" />
      <g strokeWidth={2}>
        <path d="M51 26 h18 M51 34 h12 M51 42 h16" />
      </g>
      <circle cx="60" cy="64" r="2.5" fill="currentColor" strokeWidth={0} />
    </Lienzo>
  );
}

// Visión · Después: gafas conectadas al celular.
export function DibujoGafasConectadas() {
  return (
    <Lienzo titulo="Gafas conectadas al celular">
      <Gafas x={10} y={16} escala={0.7} />
      <rect x="88" y="34" width="20" height="40" rx="5" />
      <path className="anim-flujo" d="M72 30 C 88 30, 96 24, 98 34" strokeWidth={2} />
    </Lienzo>
  );
}

// Visión · La meta: gafas que piensan solas.
export function DibujoGafasSolas() {
  return (
    <Lienzo titulo="Gafas con inteligencia artificial propia">
      <Gafas x={20} y={34} />
      <Destello x={60} y={16} tam={9} d={0} />
      <Destello x={80} y={12} tam={4} d={0.7} />
      <Destello x={40} y={14} tam={4} d={1.3} />
    </Lienzo>
  );
}

// ---- Íconos grandes de "Por qué usarlo" ----

// Concéntrate: una diana con anillos que laten.
export function IconoDiana() {
  return (
    <Lienzo titulo="Diana" caja="0 0 80 80" tam="h-[4.5rem]">
      <circle cx="40" cy="40" r="30" />
      <circle className="anim-destello-suave" style={retraso(0.3)} cx="40" cy="40" r="19" />
      <circle cx="40" cy="40" r="8" />
      <circle cx="40" cy="40" r="2.5" fill="currentColor" strokeWidth={0} />
      <path d="M40 40 L66 14 M60 12 l6 2 l2 6" />
    </Lienzo>
  );
}

// Manos libres: una mano abierta que saluda.
export function IconoMano() {
  return (
    <Lienzo titulo="Mano abierta" caja="0 0 80 80" tam="h-[4.5rem]">
      <g className="anim-saludo">
        <path d="M27 44 V22 a4 4 0 0 1 8 0 V38" />
        <path d="M35 36 V16 a4 4 0 0 1 8 0 V36" />
        <path d="M43 36 V19 a4 4 0 0 1 8 0 V38" />
        <path d="M51 38 V27 a4 4 0 0 1 8 0 V48 c0 12 -8 22 -20 22 c-8 0 -13 -4 -17 -10 L14 48 a4 4 0 0 1 6 -5 L27 50" />
      </g>
    </Lienzo>
  );
}

// Ahorra tiempo: un reloj con la aguja que gira.
export function IconoReloj() {
  return (
    <Lienzo titulo="Reloj" caja="0 0 80 80" tam="h-[4.5rem]">
      <circle cx="40" cy="42" r="28" />
      <path d="M34 8 h12 M40 8 v6" />
      <path d="M40 42 V28" />
      <path className="anim-girar" d="M40 42 L54 42" />
      <circle cx="40" cy="42" r="2.5" fill="currentColor" strokeWidth={0} />
    </Lienzo>
  );
}
