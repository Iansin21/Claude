# PowerGoms — Tienda y sitio comercial

Sitio web e-commerce para **PowerGoms**, gomitas energeticas masticables con
cafeina microencapsulada. _"La energia no se toma, se mastica."_

Construido con **Next.js (App Router) + TypeScript + Tailwind CSS**. Incluye
catalogo, carrusel de productos, carrito con persistencia en `localStorage`,
checkout por WhatsApp, pagina de distribuidores con calculadora interactiva de
ganancia potencial, formulario de contacto y FAQ.

## Caracteristicas

- Home/landing con hero, beneficios, momentos de uso y CTA.
- Tienda con carrusel, tabs (Todos / Individual / Packs) y FAQ de compra.
- Carrito lateral (drawer) con cantidades, subtotal, vaciar y datos del cliente.
- Checkout que genera un mensaje de WhatsApp con el resumen del pedido.
- Persistencia del carrito en `localStorage`.
- Pagina de **Distribuidores** con calculadora interactiva (slider + selector de
  precio) que actualiza inversion, venta, ganancia y margen en tiempo real.
- Datos y precios centralizados (`src/data/`).
- Responsive, accesible y sin claims medicos.

## Requisitos

- Node.js 18.18+ (recomendado 20+)
- npm

## Instalacion y ejecucion local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Otros comandos:

```bash
npm run build   # build de produccion
npm run start   # sirve el build
npm run lint    # linter
```

## Estructura del proyecto

```
src/
  app/                # Rutas (App Router)
    page.tsx          # Home
    tienda/           # Tienda (+ StoreView client)
    distribuidores/   # Pagina comercial + calculadora
    contacto/         # Formulario de contacto
    faq/              # Preguntas frecuentes
    layout.tsx        # Layout raiz, fuentes, metadata, providers
    globals.css       # Estilos globales y utilidades
  components/         # Componentes reutilizables
  context/           # CartContext (estado + localStorage)
  data/              # products.ts, siteConfig.ts, faqs.ts, distributor.ts
  lib/               # cart, whatsapp, distributor, formatCurrency
  types/             # Product, CartItem, DistributorScenario
public/images/       # Assets (placeholders + instrucciones)
```

## Como editar el contenido

### Productos y precios

Edita **un solo archivo**: `src/data/products.ts`. Cambia nombres, precios,
badges, descripciones e imagenes. El resto del sitio lee de ahi.

### Numero de WhatsApp, correo y redes

Edita `src/data/siteConfig.ts` **o** define variables de entorno (tienen
prioridad). Copia `.env.example` a `.env.local`:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=5215512345678   # codigo de pais + numero, sin signos
NEXT_PUBLIC_CONTACT_EMAIL=hola@powergoms.mx
NEXT_PUBLIC_SITE_URL=https://powergoms.mx
```

> El numero por defecto es un placeholder (`5210000000000`). **Reemplazalo por
> el numero real de PowerGoms** antes de publicar.

### Calculadora de distribuidores

Precios de compra/venta, opciones de precio y limites del slider estan en
`src/data/distributor.ts`.

### Imagenes

El sitio usa un mockup CSS del bote, asi que funciona sin fotos. Para usar fotos
reales, sigue las instrucciones en `public/images/README.md`.

## Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. En [vercel.com](https://vercel.com) importa el proyecto (Next.js se detecta
   automaticamente).
3. Agrega las variables de entorno `NEXT_PUBLIC_*` en el dashboard.
4. Deploy. No se requiere base de datos ni backend.

## Que editar antes de publicar

- [ ] Numero real de WhatsApp (`siteConfig` o `.env.local`).
- [ ] Correo real de contacto.
- [ ] Links reales de Instagram / TikTok.
- [ ] Imagenes reales del producto y `og-image.png` (1200x630).
- [ ] Precios finales en `src/data/products.ts`.
- [ ] Politica de envios y terminos y condiciones (agregar paginas si aplica).
- [ ] Validar el texto legal de consumo responsable con la marca.

## Pasarela de pago (opcional, futuro)

El checkout actual funciona 100% por WhatsApp y no requiere pasarela. Para
integrar Stripe o Mercado Pago:

1. Las claves publicas ya estan previstas en `.env.example`
   (`NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY`).
   Si se dejan vacias, el sitio sigue funcionando con WhatsApp.
2. Crea una API route (`src/app/api/checkout/route.ts`) que genere la sesion de
   pago en el servidor usando la clave secreta.
3. Agrega un boton "Pagar en linea" en `CartDrawer` que llame a esa ruta.

## Aviso de responsabilidad

PowerGoms contiene cafeina. Consume con moderacion. No recomendado para menores
de edad, personas embarazadas o en lactancia, ni personas sensibles a la
cafeina. Este producto no es medicamento.
