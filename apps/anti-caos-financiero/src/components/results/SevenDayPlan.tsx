import type { PlanDay } from "@/types/financial";

export function SevenDayPlan({ plan }: { plan: PlanDay[] }) {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-ink-deep">Tu plan de 7 días</h3>
      <p className="mt-1 text-sm text-ink-soft">Un paso a la vez. No tienes que hacerlo perfecto.</p>
      <ol className="mt-5 space-y-4">
        {plan.map((day) => (
          <li key={day.day} className="relative pl-12">
            <span className="absolute left-0 top-0 grid h-9 w-9 place-items-center rounded-xl bg-mint-100 text-sm font-bold text-mint-600">
              {day.day}
            </span>
            <p className="font-semibold text-ink-deep">{day.title}</p>
            <ul className="mt-1.5 space-y-1">
              {day.actions.map((action, i) => (
                <li key={i} className="flex gap-2 text-sm text-ink-soft">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint-400" />
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
