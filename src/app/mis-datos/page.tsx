import { permanentRedirect } from "next/navigation";

// La página cambió de nombre: ahora es "Mi espacio".
// La app de Android abre /mis-datos ("Abrir la web"), así que aquí la mandamos a la nueva.
export default function MisDatos() {
  permanentRedirect("/mi-espacio");
}
