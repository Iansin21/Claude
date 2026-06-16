import { jsPDF } from "jspdf";
import type { FinancialResult, RiskLevel } from "@/types/financial";
import { PRODUCT_NAME, SHORT_DISCLAIMER } from "./constants";
import { formatCurrency, formatDate, todayIso } from "./format";

const RISK_LABEL: Record<RiskLevel, string> = {
  verde: "VERDE - Manejable",
  amarillo: "AMARILLO - Requiere cuidado",
  rojo: "ROJO - Atencion inmediata",
};

const RISK_RGB: Record<RiskLevel, [number, number, number]> = {
  verde: [31, 174, 127],
  amarillo: [240, 180, 41],
  rojo: [200, 80, 80],
};

/**
 * Genera y descarga un PDF limpio y profesional del plan.
 * Cliente unicamente (usa jsPDF). Sin lenguaje medico ni promesas exageradas.
 */
export function generatePlanPdf(result: FinancialResult): void {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 48;
  const maxWidth = pageWidth - margin * 2;
  let y = margin;

  const ink: [number, number, number] = [31, 41, 55];
  const soft: [number, number, number] = [100, 116, 139];

  function ensureSpace(needed: number) {
    if (y + needed > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  }

  function heading(text: string) {
    ensureSpace(28);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(...ink);
    doc.text(text, margin, y);
    y += 18;
  }

  function paragraph(text: string, opts: { color?: [number, number, number]; size?: number } = {}) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(opts.size ?? 10);
    doc.setTextColor(...(opts.color ?? soft));
    const lines = doc.splitTextToSize(text, maxWidth);
    for (const line of lines) {
      ensureSpace(14);
      doc.text(line, margin, y);
      y += 14;
    }
  }

  function bullet(text: string) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...ink);
    const lines = doc.splitTextToSize(text, maxWidth - 14);
    lines.forEach((line: string, i: number) => {
      ensureSpace(14);
      if (i === 0) doc.text("•", margin, y);
      doc.text(line, margin + 14, y);
      y += 14;
    });
  }

  // --- Encabezado ---------------------------------------------------------
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(15, 36, 63);
  doc.text(PRODUCT_NAME, margin, y);
  y += 22;
  paragraph(`Generado el ${formatDate(todayIso())}`, { size: 9 });
  y += 6;

  // --- Diagnostico semaforo ----------------------------------------------
  const [r, g, b] = RISK_RGB[result.riskLevel];
  ensureSpace(40);
  doc.setFillColor(r, g, b);
  doc.roundedRect(margin, y - 12, maxWidth, 26, 6, 6, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(`Diagnostico: ${RISK_LABEL[result.riskLevel]}`, margin + 12, y + 5);
  y += 34;

  // --- Resumen financiero -------------------------------------------------
  heading("Resumen financiero");
  const summary: [string, string][] = [
    ["Dinero disponible hoy", formatCurrency(result.availableCash)],
    ["Dias hasta tu proximo ingreso", String(result.daysUntilIncome)],
    ["Total de pagos urgentes", formatCurrency(result.totalUrgentPayments)],
    ["Total de gastos inevitables", formatCurrency(result.totalUnavoidableExpenses)],
    ["Dinero restante estimado", formatCurrency(result.remainingCash)],
    ["Presupuesto diario sugerido", formatCurrency(result.dailyBudget)],
  ];
  summary.forEach(([label, value]) => {
    ensureSpace(14);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...soft);
    doc.text(label, margin, y);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...ink);
    doc.text(value, pageWidth - margin, y, { align: "right" });
    y += 16;
  });
  y += 8;

  // --- Pagos priorizados --------------------------------------------------
  if (result.prioritizedPayments.length > 0) {
    heading("Pagos priorizados");
    result.prioritizedPayments.forEach((p) => {
      bullet(
        `${p.rank}. ${p.item.name} - ${formatCurrency(p.item.amount)}` +
          (p.item.dueDate ? ` (vence ${formatDate(p.item.dueDate)})` : ""),
      );
      paragraph(p.recommendation, { size: 9 });
      y += 2;
    });
    y += 6;
  }

  // --- Plan de 7 dias -----------------------------------------------------
  heading("Tu plan de 7 dias");
  result.sevenDayPlan.forEach((day) => {
    ensureSpace(18);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...ink);
    doc.text(`Dia ${day.day}: ${day.title}`, margin, y);
    y += 14;
    day.actions.forEach((a) => bullet(a));
    y += 4;
  });

  // --- Mensaje empatico ---------------------------------------------------
  heading("Una nota para ti");
  paragraph(result.empathyMessage, { color: ink });
  y += 6;

  // --- Advertencias -------------------------------------------------------
  if (result.warnings.length > 0) {
    heading("Ten en cuenta");
    result.warnings.forEach((w) => bullet(w));
    y += 6;
  }

  // --- Disclaimer ---------------------------------------------------------
  ensureSpace(30);
  doc.setDrawColor(220, 220, 220);
  doc.line(margin, y, pageWidth - margin, y);
  y += 12;
  paragraph(SHORT_DISCLAIMER, { size: 8 });

  doc.save("plan-anti-caos-financiero-7-dias.pdf");
}
