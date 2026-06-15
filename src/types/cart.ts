import type { Product } from "./product";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerInfo {
  name: string;
  city: string;
}

/** Escenario calculado para la pagina de distribuidores. */
export interface DistributorScenario {
  units: number;
  buyPrice: number;
  sellPrice: number;
  profitPerUnit: number;
  monthlyProfit: number;
  investment: number;
  totalSales: number;
  margin: number;
}
