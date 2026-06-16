import type { FinancialInput, PlanDay, RiskLevel } from "@/types/financial";
import type { CoreNumbers } from "./financial-calculations";
import { formatCurrency } from "./format";

/**
 * Plan de 7 dias. La estructura base es fija (Dia 1..7) y el enfoque se
 * adapta segun el semaforo:
 *  - rojo: sobrevivencia inmediata
 *  - amarillo: control y prevencion
 *  - verde: estabilidad y pequeno ahorro
 */
export function generateSevenDayPlan(
  input: FinancialInput,
  core: CoreNumbers,
  risk: RiskLevel,
): PlanDay[] {
  const daily = formatCurrency(core.dailyBudget);
  const reducible = input.reducibleExpenses?.trim();

  const day1Extra =
    risk === "rojo"
      ? "Concentrate solo en lo que vence primero: techo, comida y transporte para trabajar."
      : "Marca cuales pagos vencen en los proximos 2-3 dias.";

  const day2Extra =
    risk === "rojo"
      ? `Pausa todo gasto no esencial. Tu limite por dia sera de ${daily} hasta tu proximo ingreso.`
      : risk === "amarillo"
        ? `Define tu limite diario en ${daily} y evita gastos no esenciales esta semana.`
        : `Tu limite diario sugerido es ${daily}. Tienes algo de margen: cuida no relajarlo de mas.`;

  const day4Extra =
    risk === "rojo"
      ? "Revisa si hay algo que puedas vender, un ingreso extra rapido o un apoyo temporal de alguien de confianza."
      : "Explora un pequeno ingreso extra o un ajuste temporal que te de mas holgura.";

  const day7Extra =
    risk === "verde"
      ? "Si sobro algo, separa una pequena cantidad como colchon para imprevistos."
      : risk === "amarillo"
        ? "Anota que gasto lograste reducir y que aprendiste para la proxima semana."
        : "Reconoce lo que lograste sostener esta semana, por pequeno que parezca. Es avance.";

  return [
    {
      day: 1,
      title: "Ver con claridad",
      actions: [
        "Revisa cuanto dinero tienes disponible hoy.",
        "Separa mentalmente (o en papel) tus gastos esenciales.",
        "Identifica los pagos que vencen primero.",
        day1Extra,
      ],
    },
    {
      day: 2,
      title: "Poner un limite",
      actions: [
        "Reduce o pausa gastos no esenciales por ahora.",
        day2Extra,
        reducible
          ? `Empieza por reducir lo que tu mismo identificaste: ${reducible}.`
          : "Elige un gasto que puedas reducir temporalmente.",
      ],
    },
    {
      day: 3,
      title: "Ordenar deudas y fechas",
      actions: [
        "Revisa tus deudas y sus fechas limite.",
        "Si algo no alcanza, considera contactar al acreedor para acordar una opcion.",
        "No tomes decisiones impulsivas (ni nuevos prestamos caros) en este momento.",
      ],
    },
    {
      day: 4,
      title: "Buscar holgura",
      actions: [
        day4Extra,
        "Confirma que tus pagos prioritarios siguen cubiertos.",
      ],
    },
    {
      day: 5,
      title: "Revisar avance",
      actions: [
        "Compara lo que llevas gastado contra tu limite diario.",
        "Ajusta el presupuesto si algo cambio (un gasto nuevo o un ingreso).",
      ],
    },
    {
      day: 6,
      title: "Preparar lo que viene",
      actions: [
        "Prepara los proximos pagos que caen cerca de tu fecha de ingreso.",
        "Deja listo (apartado o agendado) lo mas importante.",
      ],
    },
    {
      day: 7,
      title: "Cierre y respiro",
      actions: [
        "Haz un cierre rapido de la semana: que se cubrio y que quedo pendiente.",
        "Mini reflexion: una cosa que harias distinto la proxima semana.",
        day7Extra,
      ],
    },
  ];
}

/**
 * Plan extendido de 30 dias (4 semanas) para la version premium.
 * Reutiliza el plan de 7 dias como primera semana.
 */
export function generateThirtyDayPlan(weekOne: PlanDay[]): PlanDay[] {
  const weeks: { title: string; actions: string[] }[] = [
    {
      title: "Semana 1: Estabilizar",
      actions: [
        "Cubrir lo esencial y respetar el limite diario.",
        "Ordenar fechas de pago y deudas.",
      ],
    },
    {
      title: "Semana 2: Reducir presion",
      actions: [
        "Renegociar o reorganizar al menos una deuda o gasto fijo.",
        "Sostener el habito del limite diario.",
      ],
    },
    {
      title: "Semana 3: Recuperar margen",
      actions: [
        "Buscar un ingreso extra o recortar otro gasto no esencial.",
        "Empezar un pequeno colchon, aunque sea simbolico.",
      ],
    },
    {
      title: "Semana 4: Asentar el habito",
      actions: [
        "Revisar todo el mes y ajustar el presupuesto base.",
        "Definir una meta sencilla para el siguiente mes.",
      ],
    },
  ];

  // Dias 1-7 detallados + hitos semanales (dias 7,14,21,28) como resumen.
  const milestones: PlanDay[] = weeks.map((w, i) => ({
    day: (i + 1) * 7,
    title: w.title,
    actions: w.actions,
  }));

  return [...weekOne, ...milestones.filter((m) => m.day > 7)];
}

/**
 * Mensaje empatico, no clinico. Valida la emocion sin asumir diagnostico.
 * Se ajusta ligeramente al semaforo y al estres declarado.
 */
export function generateEmpathyMessage(input: FinancialInput, risk: RiskLevel): string {
  const base =
    "Lo que estas sintiendo tiene sentido. Cuando el dinero no esta claro, todo se siente mas pesado. La idea de este plan no es juzgarte, sino ayudarte a ver los siguientes pasos con mas calma.";

  const tail =
    risk === "rojo"
      ? " Hoy el objetivo no es resolver todo: es cubrir lo esencial y dar un paso a la vez."
      : risk === "amarillo"
        ? " Vas a recuperar control esta semana ordenando lo urgente, lo esencial y lo que puede esperar."
        : " Tienes una base manejable; aprovechemos esta semana para sostener el control y, si se puede, empezar un pequeno ahorro.";

  return base + tail;
}

/**
 * Advertencias importantes (no alarmistas). Se adaptan al diagnostico.
 */
export function generateWarnings(core: CoreNumbers, risk: RiskLevel): string[] {
  const warnings: string[] = [];

  if (risk === "rojo") {
    warnings.push(
      "El dinero disponible no alcanza para cubrir todos los pagos esenciales. Prioriza techo, comida y transporte para trabajar.",
    );
    warnings.push(
      "Evita prestamos rapidos con intereses muy altos para tapar el hueco: suelen empeorar la situacion.",
    );
  }

  if (core.dailyBudget > 0 && core.dailyBudget < 50) {
    warnings.push(
      "Tu presupuesto diario es muy ajustado. Reserva primero lo indispensable de cada dia.",
    );
  }

  if (core.totalDebts > 0 && core.remainingCash >= 0 && core.dailyBudget < 100) {
    warnings.push(
      "Tienes deudas activas y poco margen. Si algo no alcanza, considera acordar opciones con el acreedor antes de atrasarte.",
    );
  }

  warnings.push(
    "Estas sugerencias son educativas y generales. Tus circunstancias pueden cambiar el orden recomendado.",
  );

  return warnings;
}
