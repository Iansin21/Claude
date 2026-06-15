import { ReactNode } from "react";

interface StepContainerProps {
  step: number;
  total: number;
  title: string;
  description?: string;
  children: ReactNode;
}

/** Contenedor visual de un paso del formulario, con barra de progreso. */
export function StepContainer({ step, total, title, description, children }: StepContainerProps) {
  const pct = Math.round((step / total) * 100);
  return (
    <div className="card">
      <div className="mb-6">
        <div className="flex items-center justify-between text-sm text-ink-soft">
          <span>
            Paso {step} de {total}
          </span>
          <span>{pct}%</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-calm-100">
          <div
            className="h-full rounded-full bg-mint-500 transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <h2 className="text-2xl font-bold text-ink-deep">{title}</h2>
      {description && <p className="mt-2 text-ink-soft">{description}</p>}
      <div className="mt-6 space-y-5">{children}</div>
    </div>
  );
}
