"use server"; // <-- ¡LA MAGIA! Esto dice que todo en este archivo corre en el servidor.

import { createClient } from "@/utils/supabase/supabaseServer"; // <-- ¡Usa el cliente de SERVIDOR!
import { revalidatePath } from "next/cache";

export async function anadirProductoAlCarrito(productoId: string) {
  try {
    // 1. Obtenemos el cliente de Supabase (del lado del servidor, seguro)
    const supabase = await createClient();

    // 2. Verificamos si hay un usuario logueado
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      // Si no hay usuario, devolvemos un error
      return { success: false, error: "Usuario no autenticado." };
    }

    // 3. Esta es tu lógica de base de datos (EJEMPLO)
    //    Aquí insertarías en tu tabla 'carrito_items' o 'pedidos'
    console.log(
      `[Acción de Servidor] Usuario ${user.id} añadiendo producto ${productoId}`
    );

    const { error: insertError } = await supabase
      .from("carrito_items") // Suponiendo que tienes una tabla así
      .insert({ producto_id: productoId, user_id: user.id, cantidad: 1 });

    if (insertError) {
      throw new Error(insertError.message);
    }

    // 4. (Opcional pero recomendado) Revalidar la caché
    //    Si tienes un ícono de carrito en tu layout, esto lo forzará a actualizarse.
    revalidatePath("/carrito"); // Revalida la página del carrito
    revalidatePath("/"); // Revalida la página principal (donde esté el botón)

    return { success: true, message: "Producto añadido." };
  } catch (e) {
    return { success: false, error: e};
  }
}