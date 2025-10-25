import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { createClient } from "@/utils/supabase/supabaseServer";
// Importa los tipos de Supabase si los necesitas
import type { Session } from "@supabase/supabase-js";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nachos Burguer",
  description: "App Desarrollada por Pacheco",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // --- LÓGICA DE AUTENTICACIÓN CORREGIDA ---
  const supabase = await createClient();

  // 1. NO desestructuramos 'session' todavía.
  //    Obtenemos la respuesta completa de getSession().
  const { data: getSessionData, error: getSessionError } =
    await supabase.auth.getSession();

  if (getSessionError) {
    console.error("[Layout] Error al obtener sesión:", getSessionError.message);
  }

  // 2. Declaramos nuestra variable 'session' principal usando 'let'.
  //    Su valor inicial es el de la sesión existente (o null).
  let session: Session | null = getSessionData.session;

  // 3. Si sigue siendo 'null', la creamos.
  if (!session) {
    console.log("[Layout] No hay sesión, intentando inicio anónimo...");

    // 4. Obtenemos la respuesta de signInAnonymously().
    const { data: signInData, error: signInError } =
      await supabase.auth.signInAnonymously();
    if (signInError) {
      console.error(
        "[Layout] Error al iniciar sesión anónimamente:",
        signInError.message
      );
    } else {
      // 5. ¡LA CLAVE!
      //    REASIGNAMOS nuestra variable 'session' principal
      //    con la nueva sesión que acabamos de crear.
      session = signInData.session;
      console.log("[Layout] Sesión anónima iniciada.");
    }
  }

  // 6. Ahora, 'session' tendrá la sesión (existente o anónima)
  //    o será 'null' si todo falló.
  if (session) {
    console.log(
      `[Layout] Sesión activa: ${session.user.id} (Anónima: ${session.user.is_anonymous})`
    );
  } else {
    console.log("[Layout] No se pudo establecer una sesión.");
  }
  // --- FIN DE LA LÓGICA DE AUTENTICACIÓN ---

  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        {/* 'children' se renderiza ahora sabiendo
            que 'session' tiene la información correcta. */}
        {children}
      </body>
    </html>
  );
}
