"use client";

import Button from "./Button";
import { Database } from "@/lib/database.types";

type Producto = Database["public"]["Tables"]["productos"]["Row"];

interface Props {
  producto: Producto;
}

export default function BotonAnadir({ producto }: Props) {
  // funcion del boton
  const funcion = () => {
    alert("¡Añadiendo al carrito!" + producto.nombre);
  };

  return <Button onClick={funcion}>Compra Aqui</Button>;
}
