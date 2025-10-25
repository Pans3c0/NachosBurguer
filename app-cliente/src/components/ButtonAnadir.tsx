"use client";

import Button from "./Button";
import { Database } from "@/lib/database.types";
import { useCart } from "@/app/context/CarritoContext";
import { CartItem } from "@/lib/types";

type Producto = Database["public"]["Tables"]["productos"]["Row"];

interface Props {
  producto: Producto;
}

export default function BotonAnadir({ producto }: Props) {
  const { addToCart } = useCart();
  const handleAnadir = () => {
    const itemParaAnadir: CartItem = {
      producto_id: producto.id,
      nombre: producto.nombre,
      precio_unitario: producto.precio,
      cantidad: 1,
      imagen_url: producto.imagen_url ? producto.imagen_url : undefined,
    };
    addToCart(itemParaAnadir);
    console.log(`${producto.nombre} añadido correctamente a la cesta`);
  };
  // funcion del boton
  const funcion = () => {
    alert("¡Añadiendo al carrito!" + producto.nombre);
  };

  return <Button onClick={handleAnadir}>Compra Aqui</Button>;
}
