import type { PrioritizedPayment } from "@/types/financial";
import { formatCurrency, formatDate } from "@/lib/format";
import { CATEGORY_LABELS } from "@/lib/constants";

export function PaymentPriorityList({ payments }: { payments: PrioritizedPayment[] }) {
  if (payments.length === 0) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold text-ink-deep">Pagos priorizados</h3>
        <p className="mt-2 text-sm text-ink-soft">
          No registraste pagos ni deudas para esta semana. Si surge algo, recuerda atender primero
          lo esencial (techo, comida, transporte).
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-ink-deep">Qué conviene pagar primero</h3>
      <p className="mt-1 text-sm text-ink-soft">
        Ordenado por lo esencial, las fechas y el riesgo de penalización.
      </p>
      <ol className="mt-4 space-y-3">
        {payments.map((p) => (
          <li key={p.item.id} className="rounded-xl border border-calm-200 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-calm-100 text-sm font-bold text-ink">
                  {p.rank}
                </span>
                <div>
                  <p className="font-medium text-ink">{p.item.name}</p>
                  <p className="text-xs text-ink-soft">
                    {CATEGORY_LABELS[p.item.category]}
                    {p.item.dueDate ? ` · vence ${formatDate(p.item.dueDate)}` : ""}
                  </p>
                </div>
              </div>
              <span className="shrink-0 font-semibold text-ink">
                {formatCurrency(p.item.amount)}
              </span>
            </div>
            <p className="mt-2 text-sm text-ink-soft">{p.recommendation}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
