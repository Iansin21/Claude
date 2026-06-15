import type { FinancialInput, PaymentItem, DebtItem } from "@/types/financial";
import { todayIso } from "./format";

/** Suma segura de montos de una lista de items con `amount`. */
export function sumAmounts(items: Array<{ amount: number }>): number {
  return items.reduce((acc, it) => acc + (Number.isFinite(it.amount) ? it.amount : 0), 0);
}

/**
 * Dias (enteros, >= 1) desde hoy hasta la fecha del proximo ingreso.
 * Si la fecha es hoy o pasada, devolvemos 1 para evitar divisiones por cero
 * y para reflejar que el dinero debe alcanzar "al menos hoy".
 */
export function daysUntil(nextIncomeIso: string, fromIso: string = todayIso()): number {
  const from = new Date(`${fromIso}T00:00:00`);
  const to = new Date(`${nextIncomeIso}T00:00:00`);
  if (Number.isNaN(to.getTime()) || Number.isNaN(from.getTime())) return 1;
  const diffMs = to.getTime() - from.getTime();
  const diffDays = Math.ceil(diffMs / 86_400_000);
  return Math.max(1, diffDays);
}

export interface CoreNumbers {
  availableCash: number;
  daysUntilIncome: number;
  totalUrgentPayments: number;
  totalUnavoidableExpenses: number;
  totalDebts: number;
  totalEssentials: number;
  remainingCash: number;
  dailyBudget: number;
}

/**
 * Funcion central reutilizable: calcula todos los numeros base del
 * diagnostico a partir del input del usuario. Pura y sin efectos.
 */
export function computeCoreNumbers(input: FinancialInput): CoreNumbers {
  const availableCash = Math.max(0, input.availableCash || 0);
  const daysUntilIncome = daysUntil(input.nextIncomeDate);

  const totalUrgentPayments = sumAmounts(input.urgentPayments);
  const totalUnavoidableExpenses = sumAmounts(input.unavoidableExpenses);
  const totalDebts = sumDebts(input.debts);
  const totalEssentials = totalUrgentPayments + totalUnavoidableExpenses;

  const remainingCash = availableCash - totalEssentials;
  const dailyBudget = remainingCash > 0 ? remainingCash / daysUntilIncome : 0;

  return {
    availableCash,
    daysUntilIncome,
    totalUrgentPayments,
    totalUnavoidableExpenses,
    totalDebts,
    totalEssentials,
    remainingCash,
    dailyBudget,
  };
}

/** Suma de montos de deudas (usa `amount`, el saldo reportado). */
export function sumDebts(debts: DebtItem[]): number {
  return debts.reduce((acc, d) => acc + (Number.isFinite(d.amount) ? d.amount : 0), 0);
}

/** Total de pagos minimos de deudas (cuando se reportan). */
export function sumDebtMinimums(debts: DebtItem[]): number {
  return debts.reduce((acc, d) => acc + (d.minimumPayment && d.minimumPayment > 0 ? d.minimumPayment : 0), 0);
}

/** Asegura que un item de pago tenga `isEssential` coherente con su categoria. */
export function normalizePayment(item: PaymentItem, essentialCategories: PaymentItem["category"][]): PaymentItem {
  return {
    ...item,
    isEssential: item.isEssential || essentialCategories.includes(item.category),
  };
}
