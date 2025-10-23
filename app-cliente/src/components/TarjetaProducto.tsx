import Image from "next/image";

import React from "react";
import { Database } from "@/lib/database.types";

// Creamos un tipo 'Producto' que es una "herencia" directa
// de la tabla 'productos' en tu base de datos
type Producto = Database["public"]["Tables"]["productos"]["Row"];

interface Props {
  producto: Producto;
  action?: React.ReactNode;
}

export default function TarjetaProducto({ producto, action }: Props) {
  return (
    <div
      className="flex rounded-lg border border-gray-200 shadow-lg overflow-hidden
                 lg:flex-col"
    >
      {/* --- El Marco de la Imagen --- */}
      {producto.imagen_url ? (
        <div
          className="relative shrink-0 w-24 h-24 rounded-l-lg 
                     lg:w-full lg:h-48 lg:rounded-l-none lg:rounded-t-lg"
        >
          <Image
            src={producto.imagen_url}
            alt={`Imagen de ${producto.nombre}`}
            fill
            style={{ objectFit: "cover" }}
            priority={true}
          />
        </div>
      ) : (
        <div
          className="relative hrink-0 w-24 h-24 rounded-l-lg bg-gray-200 
                     flex items-center justify-center 
                     lg:w-full lg:h-48 lg:rounded-l-none lg:rounded-t-lg"
        >
          <span className="text-gray-500">Sin imagen</span>
        </div>
      )}

      {/* --- El Contenedor del Texto --- */}
      <div
        className="flex flex-col items-start bg-[#2D1810] text-white
                   p-4 lg:p-6 w-full"
      >
        <h2 className="text-lg lg:text-2xl text-white font-semibold mb-2">
          {producto.nombre}
        </h2>

        <p className="text-sm lg:text-base text-gray-300 mb-4 w-full">
          {producto.descripcion || "Sin descripción."}
        </p>

        <p className="text-base lg:text-xl font-bold text-yellow-400 mt-auto pt-4">
          {new Intl.NumberFormat("es-ES", {
            style: "currency",
            currency: "EUR",
          }).format(producto.precio)}
        </p>

        {action && <div className="w-full pt-4">{action}</div>}
      </div>
    </div>
  );
}
