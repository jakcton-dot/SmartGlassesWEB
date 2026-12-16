import { getSignInUrl } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";

// Lleva a la página de WorkOS para entrar (con Google o con correo).
export const GET = async () => {
  redirect(await getSignInUrl());
};
