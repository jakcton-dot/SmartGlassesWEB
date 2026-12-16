import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { producto } from "@/content/producto";
import { AuthKitProvider } from "@workos-inc/authkit-nextjs/components";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: producto.nombre,
  description: producto.subtitulo,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AuthKitProvider>{children}</AuthKitProvider>
      </body>
    </html>
  );
}
