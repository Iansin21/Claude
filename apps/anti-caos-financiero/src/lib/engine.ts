import type { FinancialInput, FinancialResult } from "@/types/financial";
import { ESSENTIAL_CATEGORIES } from "./constants";
import { computeCoreNumbers, normalizePayment } from "./financial-calculations";
import { assessRisk } from "./risk-engine";
import { prioritizePayments } from "./prioritization";
import {
  generateSevenDayPlan,
  generateEmpathyMessage,
  generateWarnings,
} from "./plan-generator";
import { detectCrisis } from "./crisis-detection";

/**
 * Orquestador principal. Recibe el input del formulario y produce el
 * FinancialResult completo que consumen /resultado y el PDF.
 *
 * Es una funcion PURA: no toca red, ni storage, ni DOM. Por eso es facil de
 * testear (ver engine.test.ts) y de reutilizar en cliente o servidor.
 */
export function computeFinancialResult(rawInput: FinancialInput): FinancialResult {
  // Normaliza la esencialidad segun categoria (vivienda/comida/etc.).
  const input: FinancialInput = {
    ...rawInput,
    urgentPayments: rawInput.urgentPayments.map((p) =>
      normalizePayment(p, ESSENTIAL_CATEGORIES),
    ),
    unavoidableExpenses: rawInput.unavoidableExpenses.map((p) =>
      normalizePayment(p, ESSENTIAL_CATEGORIES),
    ),
  };

  const core = computeCoreNumbers(input);
  const risk = assessRisk(core);
  const prioritizedPayments = prioritizePayments(
    input.urgentPayments,
    input.unavoidableExpenses,
    input.debts,
  );
  const sevenDayPlan = generateSevenDayPlan(input, core, risk.level);
  const empathyMessage = generateEmpathyMessage(input, risk.level);
  const warnings = generateWarnings(core, risk.level);
  const crisisDetected = detectCrisis(input.mainStress);

  return {
    riskLevel: risk.level,
    availableCash: core.availableCash,
    daysUntilIncome: core.daysUntilIncome,
    totalUrgentPayments: core.totalUrgentPayments,
    totalUnavoidableExpenses: core.totalUnavoidableExpenses,
    totalDebts: core.totalDebts,
    remainingCash: core.remainingCash,
    dailyBudget: core.dailyBudget,
    prioritizedPayments,
    sevenDayPlan,
    empathyMessage,
    warnings,
    crisisDetected,
  };
}

export { assessRisk } from "./risk-engine";
