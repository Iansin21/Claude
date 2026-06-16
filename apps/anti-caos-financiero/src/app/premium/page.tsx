import type { Metadata } from "next";
import Link from "next/link";
import { Check, Sparkles, BadgeInfo } from "lucide-react";
import { PLANS } from "@/data/pricing";
import { formatCurrency } from "@/lib/format";
import { isDemoMode } from "@/lib/config";
import { PurchaseButton } from "@/components/premium/PurchaseButton";
import { DisclaimerBox } from "@/components/shared/DisclaimerBox";

export const metadata: Metadata = {
  title: "Premium · Plan Anti-Caos Financiero",
  description: "Un pago único para pasar del plan de 7 días a un plan de 30 días más completo.",
};

const freePlan = PLANS.find((p) => p.id === "gratis")!;
const paidPlans = PLANS.filter((p) => p.price > 0);

export default function PremiumPage() {
  return (
    <div className="container-app max-w-5xl py-12 sm:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-mint-100 px-3 py-1 text-sm font-medium text-mint-600">
          <Sparkles className="h-4 w-4" /> Pago único · sin suscripciones
        </span>
        <h1 className="mt-4 text-4xl font-bold text-ink-deep">De sobrevivir la semana a ordenar el mes</h1>
        <p className="mt-3 text-ink-soft">
          El plan de 7 días siempre es gratis. Si quieres ir más allá, elige un paquete de pago
          único. Sin cargos recurrentes, sin letras chiquitas.
        </p>
      </div>

      {isDemoMode && (
        <div className="mx-auto mt-8 flex max-w-2xl items-start gap-2 rounded-xl border border-caution-ring/40 bg-caution-bg p-4 text-sm text-caution-text">
          <BadgeInfo className="mt-0.5 h-5 w-5 shrink-0" />
          <p>
            <strong>Modo demo:</strong> los pagos están desactivados. Puedes ver toda la oferta, pero
            no se realiza ningún cobro hasta configurar la pasarela (Stripe o Mercado Pago) en las
            variables de entorno.
          </p>
        </div>
      )}

      {/* Plan gratuito */}
      <div className="mt-10 rounded-xl2 border border-calm-200 bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-ink-deep">{freePlan.name}</h2>
            <p className="text-sm text-ink-soft">{freePlan.tagline}</p>
          </div>
          <Link href="/crear-plan" className="btn-secondary">
            Empezar gratis
          </Link>
        </div>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {freePlan.features.map((f) => (
            <li key={f} className="flex gap-2 text-sm text-ink-soft">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint-500" /> {f}
            </li>
          ))}
        </ul>
      </div>

      {/* Planes de pago */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {paidPlans.map((plan) => (
          <div
            key={plan.id}
            className={`card flex flex-col ${plan.highlighted ? "ring-2 ring-mint-400" : ""}`}
          >
            {plan.highlighted && (
              <span className="mb-3 inline-block w-fit rounded-full bg-mint-100 px-3 py-1 text-xs font-semibold text-mint-600">
                Más elegido
              </span>
            )}
            <h3 className="text-lg font-semibold text-ink-deep">{plan.name}</h3>
            <p className="mt-1 text-sm text-ink-soft">{plan.tagline}</p>
            <p className="mt-4 text-3xl font-bold text-ink-deep">
              {formatCurrency(plan.price)}
              <span className="text-sm font-normal text-ink-soft"> · pago único</span>
            </p>
            <ul className="mt-5 flex-1 space-y-2.5">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-ink-soft">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint-500" /> {f}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <PurchaseButton
                sku={plan.sku!}
                label={isDemoMode ? "Comprar (demo)" : `Comprar por ${formatCurrency(plan.price)}`}
                highlighted={plan.highlighted}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-3xl">
        <DisclaimerBox variant="long" />
      </div>
    </div>
  );
}
