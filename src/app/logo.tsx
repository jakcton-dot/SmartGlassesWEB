import Image from "next/image";

// El logo de SmartGlasses AI (el mismo ícono de la app de Android).
// decorativo = true cuando ya hay texto "SmartGlasses AI" al lado, para no leerlo dos veces.
export default function Logo({
  tam = 32,
  decorativo = false,
  className = "",
}: {
  tam?: number;
  decorativo?: boolean;
  className?: string;
}) {
  return (
    <Image
      src="/logo/smartglasses-logo.svg"
      alt={decorativo ? "" : "Logo de SmartGlasses AI"}
      width={tam}
      height={tam}
      // Es un SVG: se sirve tal cual (Vercel no "optimiza" SVG y lo dejaría roto).
      unoptimized
      className={`shrink-0 rounded-[22%] ring-1 ring-white/10 ${className}`}
    />
  );
}
