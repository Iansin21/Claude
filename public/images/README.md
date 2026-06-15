# Imagenes de PowerGoms

El sitio funciona SIN imagenes reales: los productos y el hero dejan el espacio
vacio (`src/components/ImagePlaceholder.tsx`). Cuando tengas las fotos reales,
reemplaza ese placeholder por `next/image` y conecta las rutas de abajo.

## Archivos a reemplazar

| Archivo                        | Uso                                   |
| ------------------------------ | ------------------------------------- |
| `logo-powergoms.svg`           | Logo de la marca (placeholder actual) |
| `powergoms-1.png`              | Foto del bote individual              |
| `powergoms-5.png` (pack5)      | Foto del pack de 5                     |
| `powergoms-10.png` (pack10)    | Foto del pack de 10                    |
| `hero-product.png`             | Imagen principal del hero             |
| `og-image.png` (1200x630)      | Imagen para compartir en redes (OG)   |

## Como usar fotos reales en las cards

Las rutas ya estan declaradas en `src/data/products.ts` (`image`). Para mostrar
las fotos en lugar del mockup CSS, edita `src/components/ProductCard.tsx` y
`src/components/HeroSection.tsx` para usar `next/image`:

```tsx
import Image from "next/image";

<Image
  src={product.image}
  alt={product.name}
  width={400}
  height={533}
  className="mx-auto"
/>
```

Recomendado: fondo transparente (PNG/WebP) y proporcion vertical ~3:4.
