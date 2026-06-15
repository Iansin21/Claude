import { describe, it, expect } from "vitest";
import { computeFinancialResult } from "./engine";
import type { FinancialInput, PaymentItem } from "@/types/financial";

/** Fecha ISO a N dias de hoy (para que daysUntilIncome sea estable). */
function futureIso(days: number): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  const tz = d.getTimezoneOffset() * 60_000;
  return new Date(d.getTime() - tz).toISOString().slice(0, 10);
}

function payment(over: Partial<PaymentItem> = {}): PaymentItem {
  return {
    id: Math.random().toString(36).slice(2),
    name: "Gasto",
    amount: 0,
    category: "otro",
    urgencyLevel: "media",
    isEssential: false,
    hasPenalty: false,
    ...over,
  };
}

function baseInput(over: Partial<FinancialInput> = {}): FinancialInput {
  return {
    availableCash: 0,
    nextIncomeDate: futureIso(7),
    nextIncomeAmount: 5000,
    urgentPayments: [],
    unavoidableExpenses: [],
    debts: [],
    reducibleExpenses: "",
    mainStress: "",
    ...over,
  };
}

describe("computeFinancialResult - semaforo", () => {
  it("caso verde: dinero suficiente con buen margen", () => {
    const input = baseInput({
      availableCash: 5000,
      urgentPayments: [payment({ name: "Renta", amount: 1500, category: "vivienda" })],
      unavoidableExpenses: [payment({ name: "Despensa", amount: 500, category: "alimentacion" })],
    });
    const res = computeFinancialResult(input);
    expect(res.riskLevel).toBe("verde");
    expect(res.remainingCash).toBe(3000);
    expect(res.dailyBudget).toBeGreaterThan(0);
  });

  it("caso amarillo: cubre lo esencial pero con poco margen", () => {
    const input = baseInput({
      availableCash: 2200,
      nextIncomeDate: futureIso(10),
      urgentPayments: [payment({ name: "Renta", amount: 1500, category: "vivienda" })],
      unavoidableExpenses: [payment({ name: "Despensa", amount: 500, category: "alimentacion" })],
    });
    const res = computeFinancialResult(input);
    expect(res.riskLevel).toBe("amarillo");
    expect(res.remainingCash).toBe(200);
  });

  it("caso rojo: no alcanza para pagos esenciales", () => {
    const input = baseInput({
      availableCash: 1000,
      urgentPayments: [payment({ name: "Renta", amount: 1500, category: "vivienda" })],
      unavoidableExpenses: [payment({ name: "Despensa", amount: 500, category: "alimentacion" })],
    });
    const res = computeFinancialResult(input);
    expect(res.riskLevel).toBe("rojo");
    expect(res.remainingCash).toBe(-1000);
    expect(res.dailyBudget).toBe(0);
  });
});

describe("computeFinancialResult - estructura", () => {
  it("caso sin deudas: totalDebts es 0 y el plan tiene 7 dias", () => {
    const input = baseInput({
      availableCash: 3000,
      unavoidableExpenses: [payment({ name: "Comida", amount: 800, category: "alimentacion" })],
    });
    const res = computeFinancialResult(input);
    expect(res.totalDebts).toBe(0);
    expect(res.sevenDayPlan).toHaveLength(7);
    expect(res.sevenDayPlan.map((d) => d.day)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it("marca como esencial los gastos de categoria basica", () => {
    const input = baseInput({
      availableCash: 3000,
      unavoidableExpenses: [payment({ name: "Luz", amount: 400, category: "servicios" })],
    });
    const res = computeFinancialResult(input);
    const luz = res.prioritizedPayments.find((p) => p.item.name === "Luz");
    expect(luz?.item.isEssential).toBe(true);
  });
});

describe("computeFinancialResult - priorizacion", () => {
  it("ordena esenciales antes que no esenciales, y por fecha", () => {
    const input = baseInput({
      availableCash: 5000,
      urgentPayments: [
        payment({ name: "Streaming", amount: 150, category: "suscripcion" }),
        payment({
          name: "Renta",
          amount: 2000,
          category: "vivienda",
          dueDate: futureIso(2),
        }),
        payment({
          name: "Luz",
          amount: 400,
          category: "servicios",
          dueDate: futureIso(1),
        }),
      ],
    });
    const res = computeFinancialResult(input);
    const order = res.prioritizedPayments.map((p) => p.item.name);
    // Esenciales primero (Luz vence antes que Renta), Streaming al final.
    expect(order[0]).toBe("Luz");
    expect(order[1]).toBe("Renta");
    expect(order[order.length - 1]).toBe("Streaming");
  });
});

describe("computeFinancialResult - texto sensible", () => {
  it("detecta posible crisis emocional en el campo de estres", () => {
    const input = baseInput({
      availableCash: 3000,
      unavoidableExpenses: [payment({ name: "Comida", amount: 500, category: "alimentacion" })],
      mainStress: "Ya no quiero vivir, todo me supera",
    });
    const res = computeFinancialResult(input);
    expect(res.crisisDetected).toBe(true);
  });

  it("no marca crisis en estres financiero normal", () => {
    const input = baseInput({
      availableCash: 3000,
      unavoidableExpenses: [payment({ name: "Comida", amount: 500, category: "alimentacion" })],
      mainStress: "Me estresa no llegar a fin de mes con la renta",
    });
    const res = computeFinancialResult(input);
    expect(res.crisisDetected).toBe(false);
  });
});
