"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RotateCcw, FileQuestion } from "lucide-react";

import { RiskBadge } from "@/components/results/RiskBadge";
import { FinancialSummaryCard } from "@/components/results/FinancialSummaryCard";
import { PaymentPriorityList } from "@/components/results/PaymentPriorityList";
import { SevenDayPlan } from "@/components/results/SevenDayPlan";
import { EmpathyMessage } from "@/components/results/EmpathyMessage";
import { WarningsList } from "@/components/results/WarningsList";
import { DownloadPdfButton } from "@/components/results/DownloadPdfButton";
import { PremiumCTA } from "@/components/results/PremiumCTA";
import { LeadCaptureForm } from "@/components/results/LeadCaptureForm";
import { SafetyMessage } from "@/components/shared/SafetyMessage";
import { DisclaimerBox } from "@/components/shared/DisclaimerBox";

import { loadResult, clearAll } from "@/lib/store";
import { RISK_MESSAGES } from "@/lib/constants";
import type { FinancialResult } from "@/types/financial";

export default function ResultadoPage() {
  const router = useRouter();
  const [result, setResult] = useState<FinancialResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setResult(loadResult());
    setLoading(false);
  }, []);

  function restart() {
    clearAll();
    router.push("/crear-plan");
  }

  if (loading) {
    return (
      <div className="container-app py-20 text-center text-ink-soft">Cargando tu plan...</div>
    );
  }

  if (!result) {
    return (
      <div className="container-app max-w-xl py-20 text-center">
        <FileQuestion className="mx-auto h-12 w-12 text-ink-soft" />
        <h1 className="mt-4 text-2xl font-bold text-ink-deep">Aún no hay un plan que mostrar</h1>
        <p className="mt-2 text-ink-soft">
          Parece que todavía no creaste tu plan, o ya reiniciaste tus datos.
        </p>
        <Link href="/crear-plan" className="btn-primary mt-6">
          Crear mi plan de 7 días
        </Link>
      </div>
    );
  }

  return (
    <div className="container-app max-w-3xl py-10 sm:py-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-ink-deep">Tu plan de esta semana</h1>
          <p className="mt-1 text-ink-soft">Aquí está lo que conviene hacer, paso a paso.</p>
        </div>
        <button type="button" onClick={restart} className="btn-secondary self-start text-sm">
          <RotateCcw className="h-4 w-4" /> Reiniciar plan
        </button>
      </div>

      <div className="mt-8 space-y-6">
        {result.crisisDetected && <SafetyMessage />}

        <RiskBadge level={result.riskLevel} message={RISK_MESSAGES[result.riskLevel]} />

        <FinancialSummaryCard result={result} />

        <PaymentPriorityList payments={result.prioritizedPayments} />

        <SevenDayPlan plan={result.sevenDayPlan} />

        <EmpathyMessage message={result.empathyMessage} />

        <WarningsList warnings={result.warnings} />

        <div className="card">
          <h3 className="text-lg font-semibold text-ink-deep">Llévate tu plan</h3>
          <p className="mt-1 text-sm text-ink-soft">
            Descárgalo en PDF para consultarlo durante la semana.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <DownloadPdfButton result={result} />
            <button type="button" onClick={restart} className="btn-secondary w-full sm:w-auto">
              <RotateCcw className="h-5 w-5" /> Empezar de nuevo
            </button>
          </div>
        </div>

        <LeadCaptureForm dailyBudget={result.dailyBudget} />

        <PremiumCTA />

        <DisclaimerBox variant="long" />
      </div>
    </div>
  );
}
