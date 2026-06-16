import type {
  DebtItem,
  PaymentItem,
  PrioritizedPayment,
  UrgencyLevel,
} from "@/types/financial";
import { CATEGORY_LABELS } from "./constants";

const URGENCY_WEIGHT: Record<UrgencyLevel, number> = { alta: 0, media: 1, baja: 2 };
const STRESS_TO_URGENCY: Record<DebtItem["stressLevel"], UrgencyLevel> = {
  alto: "alta",
  medio: "media",
  bajo: "baja",
};

/** Fecha como timestamp; sin fecha => muy lejano (menor prioridad por fecha). */
function dueTime(dueDate?: string): number {
  if (!dueDate) return Number.POSITIVE_INFINITY;
  const t = new Date(`${dueDate}T00:00:00`).getTime();
  return Number.isNaN(t) ? Number.POSITIVE_INFINITY : t;
}

/**
 * Convierte una deuda en un PaymentItem para poder priorizarla junto al resto.
 * Usa el pago minimo si existe (lo accionable esta semana); si no, el saldo.
 */
function debtToPayment(debt: DebtItem): PaymentItem {
  return {
    id: debt.id,
    name: debt.name,
    amount: debt.minimumPayment && debt.minimumPayment > 0 ? debt.minimumPayment : debt.amount,
    dueDate: debt.dueDate,
    category: "deuda",
    urgencyLevel: STRESS_TO_URGENCY[debt.stressLevel],
    isEssential: false,
    hasPenalty: true, // las deudas suelen generar recargos/intereses
  };
}

/**
 * Ordena pagos/gastos/deudas por prioridad. Criterios, en orden:
 *  1. Necesidades basicas (esenciales) primero.
 *  2. Fecha limite mas cercana.
 *  3. Genera penalizacion o corte de servicio.
 *  4. Mayor urgencia (o mayor estres en deudas).
 *  5. Gastos no esenciales al final.
 */
export function prioritizePayments(
  urgentPayments: PaymentItem[],
  unavoidableExpenses: PaymentItem[],
  debts: DebtItem[],
): PrioritizedPayment[] {
  const all: PaymentItem[] = [
    ...urgentPayments,
    ...unavoidableExpenses,
    ...debts.map(debtToPayment),
  ];

  const sorted = [...all].sort((a, b) => {
    // 1. Esenciales primero.
    if (a.isEssential !== b.isEssential) return a.isEssential ? -1 : 1;
    // 2. Fecha limite mas cercana.
    const dt = dueTime(a.dueDate) - dueTime(b.dueDate);
    if (dt !== 0) return dt;
    // 3. Penalizacion / corte de servicio.
    if (a.hasPenalty !== b.hasPenalty) return a.hasPenalty ? -1 : 1;
    // 4. Urgencia.
    const uw = URGENCY_WEIGHT[a.urgencyLevel] - URGENCY_WEIGHT[b.urgencyLevel];
    if (uw !== 0) return uw;
    // 5. Estable por nombre.
    return a.name.localeCompare(b.name);
  });

  return sorted.map((item, index) => ({
    item,
    rank: index + 1,
    recommendation: buildRecommendation(item),
  }));
}

/**
 * Redacta una recomendacion educativa y cuidadosa (nunca imperativa ni
 * culpabilizadora). Se adapta a los atributos del pago.
 */
export function buildRecommendation(item: PaymentItem): string {
  const parts: string[] = [];

  if (item.isEssential) {
    parts.push(
      `Cubre una necesidad basica (${CATEGORY_LABELS[item.category].toLowerCase()}), por eso conviene atenderlo primero.`,
    );
  } else if (item.category === "deuda") {
    parts.push(
      "Es una deuda: si no puedes cubrirla completa, considera contactar al acreedor para acordar una opcion.",
    );
  } else {
    parts.push("No es esencial; podria esperar o ajustarse si el dinero esta apretado.");
  }

  if (item.hasPenalty && item.category !== "deuda") {
    parts.push("Considera priorizarlo porque podria generar un recargo o corte de servicio.");
  }

  if (item.dueDate) {
    parts.push("Tiene fecha limite cercana, tenlo presente al ordenar tus pagos.");
  }

  return parts.join(" ");
}
