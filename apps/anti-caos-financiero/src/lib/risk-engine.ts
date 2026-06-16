import type { RiskLevel } from "@/types/financial";
import type { CoreNumbers } from "./financial-calculations";
import { GREEN_BUFFER_RATIO, TIGHT_DAILY_BUDGET_MXN } from "./constants";

export interface RiskAssessment {
  level: RiskLevel;
  message: string;
}

/**
 * Determina el semaforo a partir de los numeros base.
 *
 * Heuristica EDUCATIVA (no formula financiera regulada):
 *  - ROJO:     el dinero disponible NO cubre pagos urgentes + gastos
 *              inevitables (remainingCash < 0).
 *  - VERDE:    tras cubrir esenciales queda un colchon comodo
 *              (>= GREEN_BUFFER_RATIO de los esenciales) y el presupuesto
 *              diario no es asfixiante.
 *  - AMARILLO: cubre lo esencial pero con poco margen.
 *
 * Caso sin esenciales: si no hay pagos urgentes ni gastos inevitables y hay
 * algo de dinero, la semana se considera manejable (verde).
 */
export function assessRisk(core: CoreNumbers): RiskAssessment {
  const { remainingCash, totalEssentials, dailyBudget, availableCash } = core;

  // No alcanza para lo esencial -> rojo.
  if (remainingCash < 0) {
    return {
      level: "rojo",
      message:
        "Tu situacion necesita atencion inmediata. Vamos a priorizar lo esencial y evitar decisiones impulsivas.",
    };
  }

  // Sin esenciales reportados: manejable si hay dinero disponible.
  if (totalEssentials === 0) {
    return {
      level: availableCash > 0 ? "verde" : "amarillo",
      message:
        availableCash > 0
          ? "Tu situacion parece manejable si mantienes control esta semana."
          : "Tu situacion requiere cuidado. Conviene reducir gastos no esenciales y priorizar pagos.",
    };
  }

  const bufferRatio = remainingCash / totalEssentials;
  const comfortableBuffer = bufferRatio >= GREEN_BUFFER_RATIO;
  const tightDaily = dailyBudget < TIGHT_DAILY_BUDGET_MXN;

  if (comfortableBuffer && !tightDaily) {
    return {
      level: "verde",
      message: "Tu situacion parece manejable si mantienes control esta semana.",
    };
  }

  return {
    level: "amarillo",
    message:
      "Tu situacion requiere cuidado. Conviene reducir gastos no esenciales y priorizar pagos.",
  };
}
