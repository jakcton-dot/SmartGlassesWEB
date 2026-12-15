import type { CSSProperties } from "react";

export type Fase = "reposo" | "espera" | "escuchando" | "pensando" | "hablando";

// El círculo de Even, como en EvenOrb.kt:
//  - Hablando: crece y se mueve con la voz.
//  - Escuchando: "respira" despacio.
//  - Pensando: un arco gira alrededor.
//  - En reposo: pequeño y tenue.
export default function Orbe({ fase, tam, color }: { fase: Fase; tam: number; color?: string }) {
  const estado =
    fase === "hablando"
      ? "orbe-hablando"
      : fase === "pensando"
        ? "orbe-pensando"
        : fase === "escuchando" || fase === "espera"
          ? "orbe-escuchando"
          : "orbe-reposo";
  return (
    <div
      aria-hidden
      className={`orbe ${estado}`}
      style={{ "--tam": `${tam}px`, ...(color ? { "--orb": color } : {}) } as CSSProperties}
    >
      <span className="orbe-halo" />
      <span className="orbe-nucleo" />
      <span className="orbe-arco" />
    </div>
  );
}
