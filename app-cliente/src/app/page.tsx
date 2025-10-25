import { getProductos } from "@/lib/data";
import TarjetaProducto from "@/components/TarjetaProducto";
import BotonAnadir from "@/components/ButtonAnadir";
import Puntos from "@/components/Puntos";
import { Database } from "@/lib/database.types";
import { CartProvider } from "./context/CarritoContext";
// Esto le dice a Next.js: "Esta página puede guardarse en caché,
export const revalidate = 60;
type Producto = Database["public"]["Tables"]["productos"]["Row"];

export default async function Home() {
  const productos = await getProductos();
  return (
    <CartProvider>
      <main className="max-w-4xl mx-auto p-8">
        <Puntos puntos={5}></Puntos>

        <h1 className="text-3xl  font-bold text-center mb-8 bg-[#2D1810] rounded-2xl w-1/2 justify-center items-center">
          PROMOCIONES ACTUALES
        </h1>

        {/* Comprobamos si hay productos */}
        {productos && productos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productos.map((producto: Producto) => (
              <TarjetaProducto
                key={producto.id} // La 'key' es para React, para que sepa identificar cada tarjeta
                producto={producto} // Le pasamos el objeto 'producto' completo a la 'prop'
                action={<BotonAnadir producto={producto}></BotonAnadir>}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">
            Añade productos en tu Supabase Studio para verlos aquí.
          </p>
        )}
      </main>
    </CartProvider>
  );
}
