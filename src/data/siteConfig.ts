/**
 * Configuracion central de marca y contacto.
 * Edita este archivo para cambiar numero de WhatsApp, correo, redes y datos comerciales.
 * Las variables de entorno (NEXT_PUBLIC_*) tienen prioridad si estan definidas.
 */

export const siteConfig = {
  brandName: "PowerGoms",
  slogan: "La energia no se toma, se mastica",
  tagline: "Portable Energy",

  // IMPORTANT: Reemplazar por el numero real de WhatsApp de PowerGoms.
  // Formato: codigo de pais + numero, sin signos ni espacios.
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5210000000000",

  // IMPORTANT: Reemplazar por el correo real de PowerGoms.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hola@powergoms.mx",

  // Placeholders de redes sociales. Reemplazar con los handles reales.
  instagram: "https://instagram.com/powergoms",
  tiktok: "https://tiktok.com/@powergoms",

  // Referencia comercial (publicacion de Mercado Libre del pack de 10 piezas).
  mercadolibreUrl:
    "https://www.mercadolibre.com.mx/powergoms-gomitas-energeticas-sabores-frutal-pack-10-piezas/up/MLMU3300016560",

  // URL publica del sitio (para metadata Open Graph). Reemplazar al desplegar.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://powergoms.mx",

  // Datos de producto reutilizables en copy.
  product: {
    format: "Bote de 50 g",
    gummiesPerJar: "Aprox. 22 gomitas por bote",
    caffeinePerJar: "134 mg de cafeina microencapsulada por empaque de 50 g",
    flavors: "Mix frutal: uva, pina, fresa y limon",
  },

  // Aviso de consumo responsable (mostrado en varias secciones).
  responsibleNotice:
    "PowerGoms contiene cafeina. Consume con moderacion. No recomendado para menores de edad, personas embarazadas o en lactancia, ni personas sensibles a la cafeina. Este producto no es medicamento.",
} as const;

export type SiteConfig = typeof siteConfig;
