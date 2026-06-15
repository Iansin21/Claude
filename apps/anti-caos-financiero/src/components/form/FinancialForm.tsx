"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

import { StepContainer } from "./StepContainer";
import { MoneyInput } from "./MoneyInput";
import { DateInput } from "./DateInput";
import { TextAreaField } from "./TextField";
import { PaymentListInput, DebtListInput } from "./DynamicListInput";
import { SafetyMessage } from "@/components/shared/SafetyMessage";
import { DisclaimerBox } from "@/components/shared/DisclaimerBox";

import {
  financialInputSchema,
  type FinancialFormValues,
  type FinancialFormParsed,
} from "@/lib/validators";
import { computeFinancialResult } from "@/lib/engine";
import { detectCrisis } from "@/lib/crisis-detection";
import { saveInput, saveResult } from "@/lib/store";
import { STRESS_MAX_LENGTH } from "@/lib/constants";
import { todayIso } from "@/lib/format";
import type { FinancialInput, PaymentItem, DebtItem } from "@/types/financial";

const TOTAL_STEPS = 5;

const STEP_FIELDS: Record<number, (keyof FinancialFormValues)[]> = {
  1: ["availableCash", "nextIncomeDate", "nextIncomeAmount"],
  2: ["urgentPayments"],
  3: ["unavoidableExpenses", "noUnavoidableExpenses"],
  4: ["debts"],
  5: ["reducibleExpenses", "mainStress"],
};

/** Limpia "" -> undefined en fechas y arma el FinancialInput final. */
function toFinancialInput(values: FinancialFormParsed): FinancialInput {
  const cleanPayments = (items: typeof values.urgentPayments): PaymentItem[] =>
    items.map((p) => ({
      id: p.id,
      name: p.name,
      amount: p.amount,
      dueDate: p.dueDate || undefined,
      category: p.category,
      urgencyLevel: p.urgencyLevel,
      isEssential: p.isEssential,
      hasPenalty: p.hasPenalty,
    }));

  const debts: DebtItem[] = values.debts.map((d) => ({
    id: d.id,
    name: d.name,
    amount: d.amount,
    minimumPayment: d.minimumPayment || undefined,
    dueDate: d.dueDate || undefined,
    stressLevel: d.stressLevel,
  }));

  return {
    availableCash: values.availableCash,
    nextIncomeDate: values.nextIncomeDate,
    nextIncomeAmount: values.nextIncomeAmount,
    urgentPayments: cleanPayments(values.urgentPayments),
    unavoidableExpenses: cleanPayments(values.unavoidableExpenses),
    debts,
    reducibleExpenses: values.reducibleExpenses,
    mainStress: values.mainStress,
  };
}

export function FinancialForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
  } = useForm<FinancialFormValues>({
    resolver: zodResolver(financialInputSchema),
    mode: "onTouched",
    defaultValues: {
      availableCash: undefined,
      nextIncomeDate: "",
      nextIncomeAmount: undefined,
      urgentPayments: [],
      unavoidableExpenses: [],
      debts: [],
      noUnavoidableExpenses: false,
      reducibleExpenses: "",
      mainStress: "",
    },
  });

  const mainStress = watch("mainStress");
  const crisis = useMemo(() => detectCrisis(mainStress), [mainStress]);

  async function next() {
    const valid = await trigger(STEP_FIELDS[step], { shouldFocus: true });
    if (valid) setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  }

  function back() {
    setStep((s) => Math.max(1, s - 1));
  }

  function onValid(values: FinancialFormValues) {
    setSubmitting(true);
    try {
      const input = toFinancialInput(values as unknown as FinancialFormParsed);
      const result = computeFinancialResult(input);
      saveInput(input);
      saveResult(result);
      router.push("/resultado");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onValid)} className="space-y-6">
      {step === 1 && (
        <StepContainer
          step={1}
          total={TOTAL_STEPS}
          title="¿Con cuánto cuentas?"
          description="Empecemos por lo esencial: cuánto tienes hoy y cuándo vuelves a recibir dinero."
        >
          <MoneyInput
            label="¿Cuánto dinero tienes disponible hoy?"
            error={errors.availableCash?.message}
            {...register("availableCash", { valueAsNumber: true })}
          />
          <DateInput
            label="¿Cuándo vuelves a recibir dinero?"
            min={todayIso()}
            error={errors.nextIncomeDate?.message}
            {...register("nextIncomeDate")}
          />
          <MoneyInput
            label="¿Cuánto esperas recibir?"
            hint="Una estimación está bien."
            error={errors.nextIncomeAmount?.message}
            {...register("nextIncomeAmount", { valueAsNumber: true })}
          />
        </StepContainer>
      )}

      {step === 2 && (
        <StepContainer
          step={2}
          total={TOTAL_STEPS}
          title="Tus pagos urgentes"
          description="Pagos que vencen en los próximos 7 días. Puedes agregar varios."
        >
          <PaymentListInput
            name="urgentPayments"
            control={control}
            register={register}
            errors={errors}
            addLabel="Agregar pago urgente"
            emptyHint="Si no tienes pagos urgentes esta semana, puedes continuar."
          />
        </StepContainer>
      )}

      {step === 3 && (
        <StepContainer
          step={3}
          total={TOTAL_STEPS}
          title="Tus gastos inevitables"
          description="Gastos que difícilmente puedes evitar esta semana: comida, transporte, servicios."
        >
          <PaymentListInput
            name="unavoidableExpenses"
            control={control}
            register={register}
            errors={errors}
            addLabel="Agregar gasto inevitable"
            emptyHint="Agrega al menos uno o confirma abajo que no tienes."
          />
          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-calm-200 text-mint-500 focus:ring-mint-400"
              {...register("noUnavoidableExpenses")}
            />
            No tengo gastos inevitables esta semana.
          </label>
          {errors.unavoidableExpenses && (
            <p className="field-error">{errors.unavoidableExpenses.message as string}</p>
          )}
        </StepContainer>
      )}

      {step === 4 && (
        <StepContainer
          step={4}
          total={TOTAL_STEPS}
          title="¿Tienes deudas activas?"
          description="Agrega solo lo que recuerdes. Si no tienes deudas, puedes continuar sin agregar nada."
        >
          <DebtListInput control={control} register={register} errors={errors} />
        </StepContainer>
      )}

      {step === 5 && (
        <StepContainer
          step={5}
          total={TOTAL_STEPS}
          title="Un poco de contexto"
          description="Esto nos ayuda a darte un plan más cercano. Nada de esto se comparte con nadie."
        >
          <TextAreaField
            label="¿Qué gasto podrías reducir temporalmente?"
            placeholder="Ej. salidas, antojos, una suscripción..."
            rows={3}
            error={errors.reducibleExpenses?.message}
            {...register("reducibleExpenses")}
          />
          <TextAreaField
            label="¿Qué es lo que más te está estresando en este momento?"
            placeholder="Escríbelo con tus palabras."
            maxLength={STRESS_MAX_LENGTH}
            error={errors.mainStress?.message}
            {...register("mainStress")}
          />
          {crisis && <SafetyMessage />}
          <DisclaimerBox variant="long" />
        </StepContainer>
      )}

      {/* Navegacion */}
      <div className="flex items-center justify-between gap-3">
        {step > 1 ? (
          <button type="button" onClick={back} className="btn-secondary">
            <ArrowLeft className="h-5 w-5" /> Atrás
          </button>
        ) : (
          <span />
        )}

        {step < TOTAL_STEPS ? (
          <button type="button" onClick={next} className="btn-primary">
            Continuar <ArrowRight className="h-5 w-5" />
          </button>
        ) : (
          <button type="submit" disabled={submitting} className="btn-primary">
            <Sparkles className="h-5 w-5" />
            {submitting ? "Generando..." : "Ver mi plan"}
          </button>
        )}
      </div>
    </form>
  );
}
