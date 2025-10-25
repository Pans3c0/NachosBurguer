"use client";

import { createContext, useState, useContext, ReactNode } from "react";
import { CartItem } from "@/lib/types";

// 1. Definimos qué va a proveer nuestro contexto
interface CarritoContextType {
  carrito: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (producto_id: string) => void;
  // ... aquí podrías añadir 'incrementarCantidad', 'vaciarCarrito', etc.
}

// 2. Creamos el contexto (inicialmente vacío)
const CartContext = createContext<CarritoContextType | undefined>(undefined);

// 3. Creamos el "Proveedor" (Provider)
// Este es el componente que "envuelve" tu app
export function CartProvider({ children }: { children: ReactNode }) {
  // ¡AQUÍ ESTÁ TU ARRAY!
  // Se inicializa como un array vacío con el tipo <CartItem[]>
  const [carrito, setCarrito] = useState<CartItem[]>([]);

  // Lógica para añadir al carrito
  const addToCart = (itemToAdd: CartItem) => {
    setCarrito((prevCart) => {
      // Lógica para ver si el item ya existe y solo sumar cantidad...
      const existingItem = prevCart.find(
        (item) => item.producto_id === itemToAdd.producto_id
      );
      if (existingItem) {
        // ...
      }
      // ... o añadirlo si es nuevo
      return [...prevCart, itemToAdd];
    });
  };

  // Lógica para quitar del carrito
  const removeFromCart = (producto_id: string) => {
    setCarrito((prevCart) =>
      prevCart.filter((item) => item.producto_id !== producto_id)
    );
  };

  const value = {
    carrito,
    addToCart,
    removeFromCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// 4. Creamos un Hook personalizado
// Esto facilita usar el contexto en otros componentes
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart debe ser usado dentro de un CartProvider");
  }
  return context;
}
