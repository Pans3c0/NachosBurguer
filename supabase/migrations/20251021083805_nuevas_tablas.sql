-- SOLUCIÓN: Permisos para el entorno local (sigue igual)
grant usage on schema auth to postgres;
grant all privileges on table auth.users to postgres;

-- 1. Crear la tabla de Productos (sigue igual)
CREATE TABLE public.productos (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  creado_en timestamptz DEFAULT now() NOT NULL,
  nombre text NOT NULL,
  descripcion text,
  precio numeric(10, 2) NOT NULL CHECK (precio >= 0),
  categoria text,
  imagen_url text
);

-- 2. Crear la tabla de Perfiles (sigue igual)
CREATE TABLE public.perfiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nombre_completo text,
  telefono text,
  puntos_fidelidad integer DEFAULT 0 CHECK (puntos_fidelidad >= 0)
);

-- 3. (NUEVO) Crear un TIPO ENUM para los estados del pedido
--   Esto es mucho más profesional que usar 'text',
--   evita errores de escritura (ej. "Pendiente" vs "Pendeinte")
CREATE TYPE public.tipo_estado_pedido AS ENUM (
  'Pendiente',     -- El cliente lo acaba de enviar
  'EnPreparacion', -- La cocina lo ha aceptado
  'Listo',         -- La cocina lo ha terminado
  'Entregado',     -- El cliente lo ha recogido
  'Cancelado'      -- Se ha cancelado
);

-- 4. (NUEVO) Crear la tabla de Pedidos
--   Esta es la "cabeza" de la orden.
CREATE TABLE public.pedidos (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  creado_en timestamptz DEFAULT now() NOT NULL,
  -- Referencia al perfil del usuario que hizo el pedido
  user_id uuid NOT NULL REFERENCES public.perfiles(id),
  -- Usamos nuestro nuevo tipo ENUM. 'Pendiente' por defecto.
  estado public.tipo_estado_pedido DEFAULT 'Pendiente' NOT NULL,
  -- Guardamos el total calculado en el momento
  total_pedido numeric(10, 2) NOT NULL CHECK (total_pedido >= 0)
);

-- 5. (NUEVO Y MODIFICADO) Crear la tabla Linea de Pedido
--   Estos son los items *dentro* de cada pedido.
CREATE TABLE public.linea_pedido (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  -- Referencia al pedido al que pertenece
  pedido_id uuid NOT NULL REFERENCES public.pedidos(id) ON DELETE CASCADE,
  -- Referencia al producto que se pidió
  producto_id uuid REFERENCES public.productos(id) ON DELETE SET NULL, -- 'SET NULL' por si borras el producto, que no se borre el historial
  
  cantidad integer NOT NULL CHECK (cantidad > 0),
  
  -- (Recomendación Profesional)
  -- Guardamos el precio del producto EN EL MOMENTO de la compra.
  -- Si mañana cambias el precio del producto, tu pedido antiguo
  -- mantendrá el precio correcto.
  precio_unitario_cache numeric(10, 2) NOT NULL
);


-- --- HABILITAR RLS (Seguridad) ---

-- 6. Habilitar RLS en las tablas existentes
ALTER TABLE public.productos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.perfiles ENABLE ROW LEVEL SECURITY;
-- 7. (NUEVO Y MODIFICADO) Habilitar RLS en las tablas nuevas
ALTER TABLE public.pedidos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.linea_pedido ENABLE ROW LEVEL SECURITY;


-- --- POLÍTICAS DE SEGURIDAD (RLS) ---

-- 8. Políticas para Productos y Perfiles (siguen igual)
CREATE POLICY "Permitir lectura publica de productos" ON public.productos
  FOR SELECT USING (true);
CREATE POLICY "Permitir lectura del perfil propio" ON public.perfiles
  FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Permitir actualizacion del perfil propio" ON public.perfiles
  FOR UPDATE USING (auth.uid() = id);

-- 9. (NUEVO) Políticas para Pedidos (la App Cliente)
--   Permitir a los usuarios ver SUS PROPIOS pedidos
CREATE POLICY "Usuarios pueden ver sus propios pedidos" ON public.pedidos
  FOR SELECT USING (auth.uid() = user_id);
--   Permitir a los usuarios crear pedidos para SÍ MISMOS
CREATE POLICY "Usuarios pueden crear sus propios pedidos" ON public.pedidos
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 10. (NUEVO Y MODIFICADO) Políticas para Linea de Pedido (la App Cliente)
--    Permitir a los usuarios ver las líneas DE SUS PROPIOS pedidos
CREATE POLICY "Usuarios pueden ver lineas de sus pedidos" ON public.linea_pedido
  FOR SELECT USING (
    auth.uid() = (SELECT user_id FROM public.pedidos WHERE id = linea_pedido.pedido_id)
  );
--    Permitir a los usuarios crear líneas para SUS PROPIOS pedidos
CREATE POLICY "Usuarios pueden crear lineas para sus pedidos" ON public.linea_pedido
  FOR INSERT WITH CHECK (
    auth.uid() = (SELECT user_id FROM public.pedidos WHERE id = linea_pedido.pedido_id)
  );

