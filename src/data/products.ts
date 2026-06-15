import type { Product } from "@/types/product";

/**
 * Catalogo de productos PowerGoms.
 * Unico lugar para editar nombres, precios, badges e imagenes.
 * Si actualizas precios, hazlo SOLO aqui: el resto del sitio lo lee desde este archivo.
 */
export const products: Product[] = [
  {
    id: "powergoms-1",
    name: "PowerGoms Individual",
    shortDescription: "Un bote de energia masticable para probar el boost.",
    content: "1 bote de 50 g",
    units: 1,
    flavors: "Mix uva, pina, fresa y limon",
    caffeine: "134 mg por bote",
    price: 40,
    comparePrice: null,
    badge: "Ideal para probar",
    category: "individual",
    image: "/images/powergoms-1.png",
  },
  {
    id: "powergoms-5",
    name: "PowerGoms Pack 5",
    shortDescription:
      "Cinco botes para la semana, el gym, la oficina o la escuela.",
    content: "5 botes de 50 g",
    units: 5,
    flavors: "Mix uva, pina, fresa y limon",
    caffeine: "134 mg por bote",
    price: 200,
    comparePrice: null,
    badge: "Kit semanal",
    category: "pack",
    image: "/images/powergoms-5.png",
  },
  {
    id: "powergoms-10",
    name: "PowerGoms Pack 10",
    shortDescription:
      "El pack completo para compartir, revender o tener energia lista.",
    content: "10 botes de 50 g",
    units: 10,
    flavors: "Mix uva, pina, fresa y limon",
    caffeine: "134 mg por bote",
    price: 400,
    comparePrice: null,
    badge: "Mas vendido",
    category: "pack",
    image: "/images/powergoms-10.png",
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
