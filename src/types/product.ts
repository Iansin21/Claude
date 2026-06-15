export type ProductCategory = "individual" | "pack";

export interface Product {
  /** Identificador unico y estable. Se usa como key del carrito. */
  id: string;
  name: string;
  /** Descripcion corta para cards y carrusel. */
  shortDescription: string;
  /** Contenido del empaque, ej. "1 bote de 50 g". */
  content: string;
  /** Cantidad de botes que incluye el paquete. */
  units: number;
  flavors: string;
  /** Cafeina por bote (texto comercial, no claim medico). */
  caffeine: string;
  /** Precio de venta al publico en MXN. */
  price: number;
  /** Precio tachado / comparativo opcional en MXN. */
  comparePrice: number | null;
  badge: string | null;
  category: ProductCategory;
  image: string;
}
