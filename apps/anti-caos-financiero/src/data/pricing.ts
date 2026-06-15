export interface PlanTier {
  id: "gratis" | "express" | "extendido" | "premium";
  name: string;
  /** Precio en MXN. 0 = gratis. Editable libremente. */
  price: number;
  tagline: string;
  features: string[];
  /** Destacar visualmente como la opcion recomendada. */
  highlighted?: boolean;
  /** Identificador de producto para la pasarela (Stripe/MP). */
  sku?: string;
}

export const PLANS: PlanTier[] = [
  {
    id: "gratis",
    name: "Plan gratuito",
    price: 0,
    tagline: "Tus primeros auxilios financieros de esta semana.",
    features: [
      "Diagnostico tipo semaforo",
      "Plan de 7 dias",
      "Presupuesto diario sugerido",
      "Priorizacion de pagos",
      "PDF basico descargable",
    ],
  },
  {
    id: "express",
    name: "Reporte express",
    price: 49,
    tagline: "Un reporte mas detallado de tu semana.",
    sku: "acf_express",
    features: [
      "Todo lo del plan gratuito",
      "Reporte detallado en PDF premium",
      "Frases y recordatorios personalizados",
      "Checklist de deudas",
    ],
  },
  {
    id: "extendido",
    name: "Plan extendido",
    price: 99,
    tagline: "Pasa de sobrevivir la semana a ordenar el mes.",
    highlighted: true,
    sku: "acf_extendido",
    features: [
      "Todo lo del reporte express",
      "Plan extendido de 30 dias",
      "Tabla mensual simple",
      "Guia basica para reducir gastos",
    ],
  },
  {
    id: "premium",
    name: "Plan premium",
    price: 149,
    tagline: "El paquete completo para retomar el control.",
    sku: "acf_premium",
    features: [
      "Todo lo del plan extendido",
      "Plantilla descargable de presupuesto",
      "Checklist mensual de deudas",
      "Recordatorios sugeridos listos para copiar",
    ],
  },
];

export const PAID_PLANS = PLANS.filter((p) => p.price > 0);
