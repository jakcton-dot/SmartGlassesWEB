import { handleAuth } from "@workos-inc/authkit-nextjs";

// WorkOS regresa aquí después de entrar; luego vamos a "Mi cuenta".
export const GET = handleAuth({ returnPathname: "/mi-cuenta" });
