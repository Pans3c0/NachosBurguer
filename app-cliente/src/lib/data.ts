// app-cliente/src/lib/data.ts

import { createClient } from '../utils/supabase/supabaseServer'
import { createServerClient } from '@supabase/ssr'; // <-- ¡Importamos nuestra fábrica!

import { Database } from './database.types';
export type Producto = Database["public"]["Tables"]["productos"]["Row"]

export async function getProductos(): Promise<Producto[]> {
  // 1. Creamos el cliente llamando a nuestra función
  const supabase = createClient();

  // 2. Hacemos la consulta (esto no cambia)
  const { data, error } = await (await supabase)
    .from("productos")
    .select("*");

  // 3. Manejamos el error (esto no cambia)
  if (error) {
    console.error("Error en Base de Datos:", error.message);
    return [];
  }

  // 4. Devolvemos los datos (esto no cambia)
  return (data as Producto[]) || [];
}