import { distributorConfig } from "@/data/distributor";
import type { DistributorScenario } from "@/types/cart";

/** Calcula un escenario de ganancia potencial para distribuidores. */
export function calculateScenario(
  units: number,
  sellPrice: number,
  buyPrice: number = distributorConfig.buyPrice,
): DistributorScenario {
  const profitPerUnit = sellPrice - buyPrice;
  const monthlyProfit = units * profitPerUnit;
  const investment = units * buyPrice;
  const totalSales = units * sellPrice;
  const margin = totalSales > 0 ? (monthlyProfit / totalSales) * 100 : 0;

  return {
    units,
    buyPrice,
    sellPrice,
    profitPerUnit,
    monthlyProfit,
    investment,
    totalSales,
    margin,
  };
}
