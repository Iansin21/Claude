import Link from "next/link";
import { Check } from "lucide-react";
import { PLANS } from "@/data/pricing";
import { formatCurrency } from "@/lib/format";

export function PricingCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {PLANS.map((plan) => (
        <div
          key={plan.id}
          className={`card flex flex-col ${
            plan.highlighted ? "ring-2 ring-mint-400" : ""
          }`}
        >
          {plan.highlighted && (
            <span className="mb-3 inline-block w-fit rounded-full bg-mint-100 px-3 py-1 text-xs font-semibold text-mint-600">
              Más elegido
            </span>
          )}
          <h3 className="text-lg font-semibold text-ink-deep">{plan.name}</h3>
          <p className="mt-1 text-sm text-ink-soft">{plan.tagline}</p>
          <p className="mt-4 text-3xl font-bold text-ink-deep">
            {plan.price === 0 ? "Gratis" : formatCurrency(plan.price)}
            {plan.price > 0 && (
              <span className="text-sm font-normal text-ink-soft"> · pago único</span>
            )}
          </p>
          {!compact && (
            <ul className="mt-5 flex-1 space-y-2.5">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-ink-soft">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint-500" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          )}
          <Link
            href={plan.price === 0 ? "/crear-plan" : "/premium"}
            className={`mt-6 ${plan.highlighted ? "btn-primary" : "btn-secondary"} w-full`}
          >
            {plan.price === 0 ? "Empezar gratis" : "Ver premium"}
          </Link>
        </div>
      ))}
    </div>
  );
}
