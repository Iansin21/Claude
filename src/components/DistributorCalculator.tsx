"use client";

import { useMemo, useState } from "react";
import { TrendingUp, Wallet, Coins, Percent, Package } from "lucide-react";
import { distributorConfig } from "@/data/distributor";
import { calculateScenario } from "@/lib/distributor";
import { formatCurrency } from "@/lib/formatCurrency";
import { buildWhatsappUrl } from "@/lib/whatsapp";

const { slider, sellPriceOptions, buyPrice, defaultSellPrice } =
  distributorConfig;

export default function DistributorCalculator() {
  const [units, setUnits] = useState<number>(slider.initial);
  const [sellPrice, setSellPrice] = useState<number>(defaultSellPrice);

  const scenario = useMemo(
    () => calculateScenario(units, sellPrice, buyPrice),
    [units, sellPrice],
  );

  // Porcentaje de avance del slider para pintar la barra naranja.
  const progress = ((units - slider.min) / (slider.max - slider.min)) * 100;

  const cards = [
    {
      icon: Package,
      label: "Unidades al mes",
      value: `${units}`,
      accent: "text-white",
    },
    {
      icon: Wallet,
      label: "Inversion aproximada",
      value: formatCurrency(scenario.investment),
      accent: "text-power-yellow",
    },
    {
      icon: Coins,
      label: "Venta total estimada",
      value: formatCurrency(scenario.totalSales),
      accent: "text-power-green",
    },
    {
      icon: TrendingUp,
      label: "Ganancia estimada",
      value: formatCurrency(scenario.monthlyProfit),
      accent: "text-power-orange",
    },
    {
      icon: Percent,
      label: "Margen estimado",
      value: `${scenario.margin.toFixed(0)}%`,
      accent: "text-power-purple",
    },
  ];

  return (
    <div className="overflow-hidden rounded-3xl bg-power-blue p-6 text-white shadow-glow-blue sm:p-10">
      <div className="grid-pattern -m-6 mb-6 p-6 sm:-m-10 sm:mb-6 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-power-yellow">
          Calculadora de ganancia potencial
        </p>
        <h3 className="display-heading mt-2 text-3xl sm:text-4xl">
          Mientras mas vendes, mas ganas
        </h3>
        <p className="mt-2 max-w-2xl text-sm text-white/70">
          Selecciona cuantas unidades podrias vender al mes y visualiza una
          estimacion de tus ventas, inversion y ganancia. Los resultados son
          aproximados y pueden variar segun precio final, canal, zona y acuerdo
          comercial.
        </p>
      </div>

      {/* Slider de unidades */}
      <div className="mb-8">
        <div className="mb-3 flex items-baseline justify-between">
          <label htmlFor="units-slider" className="text-sm text-white/70">
            Unidades al mes
          </label>
          <span className="font-display text-4xl text-power-orange">
            {units}
          </span>
        </div>
        <input
          id="units-slider"
          type="range"
          min={slider.min}
          max={slider.max}
          step={slider.step}
          value={units}
          onChange={(e) => setUnits(Number(e.target.value))}
          aria-valuetext={`${units} unidades al mes`}
          className="power-range w-full"
          style={{
            background: `linear-gradient(to right, #f36700 ${progress}%, rgba(255,255,255,0.15) ${progress}%)`,
          }}
        />
        <div className="mt-1 flex justify-between text-xs text-white/40">
          <span>{slider.min}</span>
          <span>{slider.max}</span>
        </div>
      </div>

      {/* Selector de precio de venta */}
      <fieldset className="mb-8">
        <legend className="mb-3 text-sm text-white/70">
          Precio de venta estimado (compras a {formatCurrency(buyPrice)} por
          unidad)
        </legend>
        <div className="flex flex-wrap gap-2">
          {sellPriceOptions.map((price) => (
            <button
              key={price}
              type="button"
              onClick={() => setSellPrice(price)}
              aria-pressed={sellPrice === price}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                sellPrice === price
                  ? "bg-power-orange text-white shadow-glow"
                  : "bg-white/10 text-white/70 hover:bg-white/20"
              }`}
            >
              {formatCurrency(price)}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-white/60">
          Ganas{" "}
          <span className="font-bold text-power-green">
            {formatCurrency(scenario.profitPerUnit)}
          </span>{" "}
          por unidad.
        </p>
      </fieldset>

      {/* Cards de resultados */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition-all hover:border-power-orange/50 hover:shadow-glow"
          >
            <card.icon className="mb-2 h-5 w-5 text-white/50" aria-hidden="true" />
            <p className="text-xs text-white/60">{card.label}</p>
            <p
              className={`mt-1 font-display text-2xl tabular-nums sm:text-3xl ${card.accent}`}
            >
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs text-white/50">
        Estimacion potencial. No es una promesa de ganancia garantizada.
        Depende del canal, volumen, precio final y condiciones comerciales.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={buildWhatsappUrl(
            `Hola PowerGoms! Quiero vender PowerGoms. Calcule vender ${units} unidades al mes a ${formatCurrency(sellPrice)} c/u.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-power-orange px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:bg-[#ff7714] hover:-translate-y-0.5"
        >
          Quiero vender PowerGoms
        </a>
        <a
          href={buildWhatsappUrl(
            "Hola PowerGoms! Me gustaria solicitar la lista de precios para distribuidores.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/15"
        >
          Solicitar lista de precios
        </a>
      </div>
    </div>
  );
}
