import Image from "next/image";
// import { Producto } from "@/types"; // No se usa en este componente
import React from "react";

interface Props {
  puntos: number;
  action?: React.ReactNode;
}

const totalSellos = 10;

export default function Puntos({ puntos }: Props) {
  // Estilos que TODAS las celdas tendrán
  const baseStyles =
    "aspect-square rounded-md flex items-center justify-center transition-all";

  // Estilos para una celda "Rellena" (¡un sello ganado!)
  const rellenoStyles = "bg-yellow-400"; // Fondo amarillo

  // Estilos para una celda "Vacía"
  const vacioStyles = "bg-gray-600 text-gray-400 opacity-50";

  return (
    <div className="flex-col rounded-lg border border-gray-200 shadow-lg overflow-hidden bg-[#2D1810] p-6">
      <div>
        <p className="text-xl font-bold text-yellow-400 mb-4">
          Tarjeta de Sellos
        </p>
      </div>

      {/* Usamos grid-cols-10 para tener 10 celdas en una sola fila */}
      <div className="grid grid-cols-10 gap-2">
        {Array.from({ length: totalSellos }, (_, index) => (
          <div
            key={index}
            // --- 1. LÓGICA DE ESTILOS (El fondo) ---
            // 'relative' es OBLIGATORIO para que <Image fill> funcione
            className={`
              ${baseStyles}
              ${index < puntos ? rellenoStyles : vacioStyles}
              relative overflow-hidden
            `}
          >
            {/* --- 2. LÓGICA DE CONTENIDO (La imagen vs. el número) --- */}
            {/* Aquí va el ternario para el CONTENIDO */}
            {index < puntos ? (
              // Si el sello está ganado, muestra la imagen
              <Image
                src={"/images/burguer.png"} // Asegúrate de que esta ruta sea correcta
                alt="Sello ganado"
                fill
                style={{ objectFit: "cover" }}
              />
            ) : (
              // Si el sello está vacío, muestra el número
              <span className="font-bold text-lg">{index + 1}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
