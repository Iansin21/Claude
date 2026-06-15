import { Zap } from "lucide-react";

const defaultItems = [
  "FEEL THE POWER",
  "PORTABLE ENERGY",
  "ABRE, MASTICA Y SIGUE",
  "134 MG DE CAFEINA",
  "MIX FRUTAL",
  "ACTIVA TU RITMO",
];

interface MarqueeProps {
  items?: string[];
}

/** Cinta energetica con scroll infinito. Decorativa. */
export default function Marquee({ items = defaultItems }: MarqueeProps) {
  const loop = [...items, ...items];
  return (
    <div
      className="overflow-hidden bg-power-blue py-4"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee items-center gap-6 whitespace-nowrap">
        {loop.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-6 font-display text-xl uppercase tracking-wide text-white"
          >
            {item}
            <Zap className="h-5 w-5 text-power-yellow" fill="currentColor" />
          </span>
        ))}
      </div>
    </div>
  );
}
