import type { Metadata } from "next";
import { FinancialForm } from "@/components/form/FinancialForm";
import { DisclaimerBox } from "@/components/shared/DisclaimerBox";

export const metadata: Metadata = {
  title: "Crear mi plan · Plan Anti-Caos Financiero",
  description: "Responde unas preguntas simples y obtén tu plan de 7 días en minutos.",
};

export default function CrearPlanPage() {
  return (
    <div className="container-app max-w-2xl py-10 sm:py-14">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-ink-deep">Vamos a ordenar tu semana</h1>
        <p className="mt-2 text-ink-soft">
          Responde con calma. Una estimación está bien; siempre puedes ajustar después.
        </p>
      </div>

      <FinancialForm />

      <div className="mt-8">
        <DisclaimerBox />
      </div>
    </div>
  );
}
