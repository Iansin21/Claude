"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/formatCurrency";
import { buildOrderMessage, buildWhatsappUrl } from "@/lib/whatsapp";
import QuantitySelector from "./QuantitySelector";
import WarningNotice from "./WarningNotice";

export default function CartDrawer() {
  const {
    items,
    subtotal,
    isOpen,
    closeCart,
    setQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [name, setName] = useState("");
  const [city, setCity] = useState("");

  const checkoutUrl = buildWhatsappUrl(
    buildOrderMessage(items, { name, city }),
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-ink/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            aria-hidden="true"
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Carrito de compras"
          >
            <header className="flex items-center justify-between border-b border-coal/10 px-6 py-5">
              <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
                <ShoppingBag className="h-5 w-5 text-power-orange" />
                Tu carrito
              </h2>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Cerrar carrito"
                className="rounded-full p-2 text-ink transition-colors hover:bg-smoke"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <ShoppingBag className="h-12 w-12 text-coal/30" />
                <p className="text-coal/60">Tu carrito esta vacio.</p>
                <p className="text-sm text-coal/50">
                  Agrega PowerGoms y activa tu ritmo.
                </p>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4">
                  <ul className="space-y-4">
                    {items.map((item) => (
                      <li
                        key={item.product.id}
                        className="flex gap-3 rounded-2xl border border-coal/10 bg-white p-3"
                      >
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-bold text-ink">
                              {item.product.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.product.id)}
                              aria-label={`Quitar ${item.product.name}`}
                              className="text-coal/40 transition-colors hover:text-power-red"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="text-xs text-coal/60">
                            {formatCurrency(item.product.price)} c/u
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <QuantitySelector
                              quantity={item.quantity}
                              onChange={(q) => setQuantity(item.product.id, q)}
                            />
                            <span className="font-bold text-ink">
                              {formatCurrency(
                                item.product.price * item.quantity,
                              )}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="mt-4 text-sm font-medium text-coal/50 underline-offset-2 hover:text-power-red hover:underline"
                  >
                    Vaciar carrito
                  </button>

                  <div className="mt-6 grid grid-cols-1 gap-3">
                    <label className="text-sm font-medium text-coal/80">
                      Nombre (opcional)
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Tu nombre"
                        className="mt-1 w-full rounded-xl border border-coal/15 bg-white px-3 py-2 text-sm text-ink focus:border-power-orange focus:outline-none"
                      />
                    </label>
                    <label className="text-sm font-medium text-coal/80">
                      Ciudad (opcional)
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Tu ciudad"
                        className="mt-1 w-full rounded-xl border border-coal/15 bg-white px-3 py-2 text-sm text-ink focus:border-power-orange focus:outline-none"
                      />
                    </label>
                  </div>
                </div>

                <footer className="border-t border-coal/10 px-6 py-5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm text-coal/70">Subtotal</span>
                    <span className="font-display text-2xl text-ink">
                      {formatCurrency(subtotal)}
                    </span>
                  </div>
                  <a
                    href={checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-power-green px-6 py-4 text-base font-bold text-ink transition-all hover:bg-[#7fe04d] hover:-translate-y-0.5"
                  >
                    Finalizar por WhatsApp
                  </a>
                  <p className="mt-2 text-center text-xs text-coal/50">
                    Se abrira WhatsApp con el resumen de tu pedido.
                  </p>
                  <WarningNotice compact className="mt-4" />
                </footer>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
