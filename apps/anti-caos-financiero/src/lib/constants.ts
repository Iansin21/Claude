import type { PaymentCategory } from "@/types/financial";

export const PRODUCT_NAME = "Plan Anti-Caos Financiero de 7 Dias";
export const CURRENCY = "MXN";
export const LOCALE = "es-MX";

/** Limite de caracteres para los campos de texto libre. */
export const STRESS_MAX_LENGTH = 400;
export const TEXT_MAX_LENGTH = 200;

/** Categorias que cubren necesidades basicas -> se consideran esenciales. */
export const ESSENTIAL_CATEGORIES: PaymentCategory[] = [
  "vivienda",
  "alimentacion",
  "transporte",
  "servicios",
  "salud",
];

export const CATEGORY_LABELS: Record<PaymentCategory, string> = {
  vivienda: "Vivienda (renta / hipoteca)",
  alimentacion: "Alimentacion (comida / despensa)",
  transporte: "Transporte (para trabajar / estudiar)",
  servicios: "Servicios (luz, agua, gas, internet)",
  salud: "Salud (medicinas, consultas)",
  deuda: "Deuda (tarjeta, prestamo)",
  educacion: "Educacion (colegiatura)",
  suscripcion: "Suscripcion (streaming, apps)",
  otro: "Otro",
};

export const URGENCY_LABELS = {
  alta: "Alta",
  media: "Media",
  baja: "Baja",
} as const;

export const STRESS_LABELS = {
  alto: "Alto",
  medio: "Medio",
  bajo: "Bajo",
} as const;

/**
 * Umbral del semaforo. Es un heuristico EDUCATIVO, no una formula financiera
 * regulada. Si tras cubrir esenciales queda un colchon >= 20% de esos
 * esenciales, la semana se considera "manejable" (verde).
 */
export const GREEN_BUFFER_RATIO = 0.2;

/** Si el presupuesto diario cae por debajo de esto (MXN), se inclina a amarillo. */
export const TIGHT_DAILY_BUDGET_MXN = 50;

/** Mensaje de diagnostico por nivel de semaforo (no alarmista). */
export const RISK_MESSAGES = {
  verde: "Tu situacion parece manejable si mantienes control esta semana.",
  amarillo:
    "Tu situacion requiere cuidado. Conviene reducir gastos no esenciales y priorizar pagos.",
  rojo: "Tu situacion necesita atencion inmediata. Vamos a priorizar lo esencial y evitar decisiones impulsivas.",
} as const;

/** Disclaimer legal corto, reutilizado en varias pantallas y en el PDF. */
export const SHORT_DISCLAIMER =
  "Esta herramienta ofrece orientacion educativa y organizacion financiera basica. No sustituye asesoria financiera, legal, psicologica o medica profesional.";

/** Disclaimer largo (incluye la nota de emergencia). */
export const LONG_DISCLAIMER =
  "Esta herramienta ofrece orientacion educativa y organizacion financiera basica. No sustituye asesoria financiera, legal, psicologica o medica profesional. Si estas en una situacion de emergencia o crisis emocional, busca ayuda profesional o contacta servicios de emergencia de tu localidad.";

/** Mensaje de seguridad cuando se detecta posible crisis emocional. */
export const CRISIS_SAFETY_MESSAGE =
  "Lamento que estes pasando por esto. Esta herramienta no esta disenada para atender emergencias emocionales. Por favor busca apoyo inmediato con una persona de confianza, servicios de emergencia de tu localidad o una linea de ayuda profesional.";
