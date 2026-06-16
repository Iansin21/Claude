"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import type { FinancialResult } from "@/types/financial";
import { generatePlanPdf } from "@/lib/pdf-generator";

export function DownloadPdfButton({ result }: { result: FinancialResult }) {
  const [busy, setBusy] = useState(false);

  async function handleDownload() {
    setBusy(true);
    try {
      // jsPDF es pesado: ya viene importado en el modulo, pero generamos en cliente.
      generatePlanPdf(result);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button type="button" onClick={handleDownload} disabled={busy} className="btn-primary w-full sm:w-auto">
      <Download className="h-5 w-5" />
      {busy ? "Preparando PDF..." : "Descargar PDF"}
    </button>
  );
}
