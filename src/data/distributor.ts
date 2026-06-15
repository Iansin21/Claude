/**
 * Parametros editables de la calculadora de distribuidores.
 * Cambia precios o limites del slider aqui.
 */
export const distributorConfig = {
  // Precio al que el distribuidor compra cada unidad (MXN).
  buyPrice: 35,
  // Precio sugerido de venta por defecto (MXN).
  defaultSellPrice: 40,
  // Opciones de precio de venta para distintos canales.
  sellPriceOptions: [40, 45, 50, 55, 60],
  // Configuracion del slider de unidades.
  slider: {
    min: 10,
    max: 1000,
    step: 10,
    initial: 100,
  },
} as const;

export interface DistributorTier {
  units: number;
  label: string;
  recommendation: string;
}

/** Niveles de referencia mostrados como tabla en la pagina de distribuidores. */
export const distributorTiers: DistributorTier[] = [
  {
    units: 40,
    label: "Prueba comercial",
    recommendation: "Ideal para validar el producto en tu mostrador.",
  },
  {
    units: 100,
    label: "Punto de venta activo",
    recommendation: "Rotacion constante en un solo local.",
  },
  {
    units: 250,
    label: "Distribuidor local",
    recommendation: "Abastece varios puntos de tu zona.",
  },
  {
    units: 500,
    label: "Distribuidor regional",
    recommendation: "Cobertura amplia con recompra potencial.",
  },
  {
    units: 1000,
    label: "Expansion mensual",
    recommendation: "Volumen para crecer y negociar mejores condiciones.",
  },
];

/** Canales donde PowerGoms puede venderse bien. */
export const distributorChannels: string[] = [
  "Gimnasios",
  "Universidades",
  "Tiendas de suplementos",
  "Cafeterias",
  "Tiendas deportivas",
  "Oficinas",
  "Eventos",
  "Vending",
  "Bares y antros",
  "Tiendas de conveniencia independientes",
];
