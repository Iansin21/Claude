import { siteConfig } from "@/data/siteConfig";
import { formatCurrency } from "./formatCurrency";
import { cartSubtotal } from "./cart";
import type { CartItem, CustomerInfo } from "@/types/cart";

/** Construye una URL https://wa.me/... con el mensaje ya codificado. */
export function buildWhatsappUrl(message: string): string {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Genera el resumen de pedido para enviar por WhatsApp. */
export function buildOrderMessage(items: CartItem[], customer?: CustomerInfo): string {
  const lines: string[] = [];
  lines.push(`Hola ${siteConfig.brandName}! Quiero hacer un pedido:`);
  lines.push("");

  items.forEach((item) => {
    const lineTotal = item.product.price * item.quantity;
    lines.push(
      `- ${item.product.name} x${item.quantity} = ${formatCurrency(lineTotal)}`,
    );
  });

  const total = cartSubtotal(items);
  lines.push("");
  lines.push(`Total: ${formatCurrency(total)}`);

  if (customer?.name) {
    lines.push("");
    lines.push(`Nombre: ${customer.name}`);
  }
  if (customer?.city) {
    lines.push(`Ciudad: ${customer.city}`);
  }

  return lines.join("\n");
}

/** Mensaje rapido para comprar un solo producto. */
export function buildSingleProductMessage(productName: string): string {
  return `Hola ${siteConfig.brandName}! Me interesa comprar: ${productName}.`;
}
