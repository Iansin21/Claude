import type { FinancialResult } from "@/types/financial";
import { formatCurrency } from "@/lib/format";

export function FinancialSummaryCard({ result }: { result: FinancialResult }) {
  const rows: { label: string; value: string; emphasis?: boolean; negative?: boolean }[] = [
    { label: "Dinero disponible hoy", value: formatCurrency(result.availableCash) },
    { label: "Días hasta tu próximo ingreso", value: `${result.daysUntilIncome}` },
    { label: "Total de pagos urgentes", value: formatCurrency(result.totalUrgentPayments) },
    { label: "Total de gastos inevitables", value: formatCurrency(result.totalUnavoidableExpenses) },
    {
      label: "Dinero restante estimado",
      value: formatCurrency(result.remainingCash),
      emphasis: true,
      negative: result.remainingCash < 0,
    },
  ];

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-ink-deep">Resumen de tu semana</h3>
      <dl className="mt-4 divide-y divide-calm-200">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between py-2.5">
            <dt className="text-sm text-ink-soft">{row.label}</dt>
            <dd
              className={`text-sm font-semibold ${
                row.negative ? "text-risk-text" : "text-ink"
              } ${row.emphasis ? "text-base" : ""}`}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 rounded-xl bg-mint-50 p-4">
        <p className="text-sm font-medium text-mint-600">Puedes gastar al día</p>
        <p className="text-3xl font-bold text-ink-deep">
          {formatCurrency(result.dailyBudget)}
          <span className="text-base font-normal text-ink-soft"> / día</span>
        </p>
        <p className="mt-1 text-xs text-ink-soft">
          Hasta tu próximo ingreso, repartido en {result.daysUntilIncome}{" "}
          {result.daysUntilIncome === 1 ? "día" : "días"}.
        </p>
      </div>
    </div>
  );
}
