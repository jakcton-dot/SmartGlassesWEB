import { authkitProxy } from "@workos-inc/authkit-nextjs";

// El "portero" (WorkOS) revisa la sesión antes de mostrar estas páginas.
export default authkitProxy();

export const config = { matcher: ["/", "/mi-cuenta", "/mis-datos", "/mi-espacio", "/app/conectar"] };
