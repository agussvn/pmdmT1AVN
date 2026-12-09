export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  seccion: string;
  categoria: string;
  plataforma: string;
  stock: number;
  imagen: string;
}

export interface ItemCarrito extends Producto {
  cantidad: number;
}