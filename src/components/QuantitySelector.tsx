"use client";

import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
  label?: string;
}

export default function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 99,
  label = "Cantidad",
}: QuantitySelectorProps) {
  const decrease = () => onChange(Math.max(min, quantity - 1));
  const increase = () => onChange(Math.min(max, quantity + 1));

  return (
    <div
      className="inline-flex items-center rounded-full border border-coal/15 bg-white"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={decrease}
        disabled={quantity <= min}
        aria-label="Disminuir cantidad"
        className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-smoke disabled:opacity-40"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span
        className="w-8 text-center text-sm font-bold tabular-nums"
        aria-live="polite"
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={increase}
        disabled={quantity >= max}
        aria-label="Aumentar cantidad"
        className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-smoke disabled:opacity-40"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
