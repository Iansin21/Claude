"use client";

import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import type { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/formatCurrency";
import { buildWhatsappUrl, buildSingleProductMessage } from "@/lib/whatsapp";
import Badge from "./Badge";
import BoteMockup from "./BoteMockup";
import QuantitySelector from "./QuantitySelector";

interface ProductCardProps {
  product: Product;
}

const toneByUnits: Record<number, "orange" | "blue" | "purple"> = {
  1: "orange",
  5: "blue",
  10: "purple",
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setQuantity(1);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-coal/10 bg-white shadow-card transition-shadow duration-300 hover:shadow-glow">
      <div className="relative bg-gradient-to-br from-cream to-smoke p-6">
        {product.badge && (
          <div className="absolute left-4 top-4 z-10">
            <Badge>{product.badge}</Badge>
          </div>
        )}
        <div className="mx-auto w-2/3">
          <BoteMockup
            label={product.units > 1 ? `x${product.units}` : undefined}
            tone={toneByUnits[product.units] ?? "orange"}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-ink">{product.name}</h3>
        <p className="mt-1 text-sm text-coal/70">{product.shortDescription}</p>

        <ul className="mt-4 space-y-1.5 text-sm text-coal/70">
          <li>• {product.content}</li>
          <li>• {product.flavors}</li>
          <li>• {product.caffeine}</li>
          <li>• Aprox. 22 gomitas por bote</li>
        </ul>

        <div className="mt-5 flex items-end gap-2">
          <span className="font-display text-3xl text-power-orange">
            {formatCurrency(product.price)}
          </span>
          {product.comparePrice && (
            <span className="mb-1 text-sm text-coal/40 line-through">
              {formatCurrency(product.comparePrice)}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <QuantitySelector quantity={quantity} onChange={setQuantity} />
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-power-orange px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:bg-[#ff7714] hover:-translate-y-0.5"
          >
            {added ? (
              <>
                <Check className="h-4 w-4" /> Agregado
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" /> Agregar al carrito
              </>
            )}
          </button>
          <a
            href={buildWhatsappUrl(buildSingleProductMessage(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-coal/15 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-smoke"
          >
            Comprar por WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
