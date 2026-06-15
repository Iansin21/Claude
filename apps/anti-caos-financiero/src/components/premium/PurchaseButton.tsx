"use client";

import { useState } from "react";
import { Loader2, ShoppingBag, Info } from "lucide-react";

interface Props {
  sku: string;
  label: string;
  highlighted?: boolean;
}

/**
 * Boton de compra. En modo demo (pagos desactivados) muestra un aviso en
 * lugar de cobrar. Cuando la pasarela este activa y configurada, redirige a
 * la URL de checkout que devuelva /api/checkout.
 */
export function PurchaseButton({ sku, label, highlighted }: Props) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sku }),
      });
      const data = await res.json();

      if (data.ok && data.url) {
        window.location.href = data.url as string;
        return;
      }
      if (data.ok && data.mode === "demo") {
        setMessage(
          "Modo demo: los pagos están desactivados. Configura tu pasarela en las variables de entorno para cobrar de verdad.",
        );
        return;
      }
      setMessage(data.error || "No se pudo iniciar el pago.");
    } catch {
      setMessage("No se pudo conectar con el servidor de pagos.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className={`${highlighted ? "btn-primary" : "btn-secondary"} w-full`}
      >
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ShoppingBag className="h-5 w-5" />}
        {label}
      </button>
      {message && (
        <p className="mt-2 flex items-start gap-1.5 text-xs text-ink-soft">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {message}
        </p>
      )}
    </div>
  );
}
