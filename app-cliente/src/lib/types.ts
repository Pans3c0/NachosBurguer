export interface CartItem {
  producto_id: string; // O el tipo 'uuid' si lo tienes
  cantidad: number;
  nombre: string;
  precio_unitario: number;
  imagen_url?: string; 
}