"use client";

import { useFieldArray, type Control, type UseFormRegister, type FieldErrors } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { MoneyInput } from "./MoneyInput";
import { DateInput } from "./DateInput";
import { TextField } from "./TextField";
import { SelectField } from "./SelectField";
import { CATEGORY_LABELS } from "@/lib/constants";
import type { FinancialFormValues } from "@/lib/validators";

const CATEGORY_OPTIONS = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
  value,
  label,
}));
const URGENCY_OPTIONS = [
  { value: "alta", label: "Urgencia alta" },
  { value: "media", label: "Urgencia media" },
  { value: "baja", label: "Urgencia baja" },
];
const STRESS_OPTIONS = [
  { value: "alto", label: "Me estresa mucho" },
  { value: "medio", label: "Me estresa algo" },
  { value: "bajo", label: "Me estresa poco" },
];

type PaymentArrayName = "urgentPayments" | "unavoidableExpenses";

interface PaymentListProps {
  name: PaymentArrayName;
  control: Control<FinancialFormValues>;
  register: UseFormRegister<FinancialFormValues>;
  errors: FieldErrors<FinancialFormValues>;
  addLabel: string;
  emptyHint: string;
}

/** Lista dinamica de pagos/gastos (nombre, monto, fecha, categoria, urgencia). */
export function PaymentListInput({
  name,
  control,
  register,
  errors,
  addLabel,
  emptyHint,
}: PaymentListProps) {
  const { fields, append, remove } = useFieldArray({ control, name });
  const fieldErrors = errors[name] as FieldErrors[] | undefined;

  return (
    <div className="space-y-4">
      {fields.length === 0 && <p className="text-sm text-ink-soft">{emptyHint}</p>}

      {fields.map((field, index) => {
        const err = fieldErrors?.[index] as Record<string, { message?: string }> | undefined;
        return (
          <div key={field.id} className="rounded-xl border border-calm-200 bg-calm-50 p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Nombre"
                placeholder="Ej. Renta, despensa, luz..."
                error={err?.name?.message}
                {...register(`${name}.${index}.name` as const)}
              />
              <MoneyInput
                label="Monto"
                error={err?.amount?.message}
                {...register(`${name}.${index}.amount` as const, { valueAsNumber: true })}
              />
              <DateInput
                label="Fecha límite (opcional)"
                error={err?.dueDate?.message}
                {...register(`${name}.${index}.dueDate` as const)}
              />
              <SelectField
                label="Categoría"
                options={CATEGORY_OPTIONS}
                {...register(`${name}.${index}.category` as const)}
              />
              <SelectField
                label="Nivel de urgencia"
                options={URGENCY_OPTIONS}
                {...register(`${name}.${index}.urgencyLevel` as const)}
              />
              <label className="flex items-center gap-2 self-end pb-3 text-sm text-ink">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-calm-200 text-mint-500 focus:ring-mint-400"
                  {...register(`${name}.${index}.hasPenalty` as const)}
                />
                Genera recargo o corte si no se paga
              </label>
            </div>
            <button
              type="button"
              onClick={() => remove(index)}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-risk-text hover:underline"
            >
              <Trash2 className="h-4 w-4" /> Quitar
            </button>
          </div>
        );
      })}

      <button
        type="button"
        onClick={() =>
          append({
            id: crypto.randomUUID(),
            name: "",
            amount: 0,
            dueDate: "",
            category: "otro",
            urgencyLevel: "media",
            isEssential: false,
            hasPenalty: false,
          })
        }
        className="btn-secondary w-full"
      >
        <Plus className="h-5 w-5" /> {addLabel}
      </button>
    </div>
  );
}

interface DebtListProps {
  control: Control<FinancialFormValues>;
  register: UseFormRegister<FinancialFormValues>;
  errors: FieldErrors<FinancialFormValues>;
}

/** Lista dinamica de deudas (nombre, saldo, pago minimo, fecha, estres). */
export function DebtListInput({ control, register, errors }: DebtListProps) {
  const { fields, append, remove } = useFieldArray({ control, name: "debts" });
  const fieldErrors = errors.debts as FieldErrors[] | undefined;

  return (
    <div className="space-y-4">
      {fields.map((field, index) => {
        const err = fieldErrors?.[index] as Record<string, { message?: string }> | undefined;
        return (
          <div key={field.id} className="rounded-xl border border-calm-200 bg-calm-50 p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Nombre de la deuda"
                placeholder="Ej. Tarjeta, préstamo..."
                error={err?.name?.message}
                {...register(`debts.${index}.name` as const)}
              />
              <MoneyInput
                label="Saldo aproximado"
                error={err?.amount?.message}
                {...register(`debts.${index}.amount` as const, { valueAsNumber: true })}
              />
              <MoneyInput
                label="Pago mínimo (opcional)"
                {...register(`debts.${index}.minimumPayment` as const, { valueAsNumber: true })}
              />
              <DateInput
                label="Próxima fecha (opcional)"
                {...register(`debts.${index}.dueDate` as const)}
              />
              <SelectField
                label="¿Cuánto te estresa?"
                options={STRESS_OPTIONS}
                {...register(`debts.${index}.stressLevel` as const)}
              />
            </div>
            <button
              type="button"
              onClick={() => remove(index)}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-risk-text hover:underline"
            >
              <Trash2 className="h-4 w-4" /> Quitar
            </button>
          </div>
        );
      })}

      <button
        type="button"
        onClick={() =>
          append({
            id: crypto.randomUUID(),
            name: "",
            amount: 0,
            minimumPayment: 0,
            dueDate: "",
            stressLevel: "medio",
          })
        }
        className="btn-secondary w-full"
      >
        <Plus className="h-5 w-5" /> Agregar deuda
      </button>
    </div>
  );
}
