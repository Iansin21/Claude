// =========================================================================
//  Tipos centrales del dominio financiero.
//  Mantener estos tipos como unica fuente de verdad: la UI, el motor de
//  calculo, el generador de plan y el PDF dependen de ellos.
// =========================================================================

/** Categorias de gasto/pago. Las "esenciales" tienen prioridad alta. */
export type PaymentCategory =
  | "vivienda" // renta / hipoteca
  | "alimentacion" // comida / despensa
  | "transporte" // pasajes / gasolina para trabajar
  | "servicios" // luz, agua, gas, internet
  | "salud" // medicinas, consultas
  | "deuda" // tarjetas, prestamos
  | "educacion" // colegiaturas
  | "suscripcion" // streaming, apps
  | "otro";

export type UrgencyLevel = "alta" | "media" | "baja";
export type StressLevel = "alto" | "medio" | "bajo";
export type RiskLevel = "verde" | "amarillo" | "rojo";

/** Un pago o gasto puntual de los proximos 7 dias. */
export interface PaymentItem {
  id: string;
  name: string;
  amount: number;
  /** Fecha limite en formato ISO "YYYY-MM-DD". Opcional para gastos difusos. */
  dueDate?: string;
  category: PaymentCategory;
  urgencyLevel: UrgencyLevel;
  /** Cubre una necesidad basica (vivienda, comida, transporte, servicios, salud). */
  isEssential: boolean;
  /** Genera penalizacion, recargo o corte de servicio si no se cubre. */
  hasPenalty: boolean;
}

/** Una deuda activa (revolvente o a plazos). */
export interface DebtItem {
  id: string;
  name: string;
  amount: number;
  minimumPayment?: number;
  dueDate?: string;
  /** Estres percibido por la persona respecto a esta deuda. */
  stressLevel: StressLevel;
}

/** Lo que la persona captura en el formulario. */
export interface FinancialInput {
  availableCash: number;
  /** ISO "YYYY-MM-DD" del proximo ingreso. */
  nextIncomeDate: string;
  nextIncomeAmount: number;
  urgentPayments: PaymentItem[];
  unavoidableExpenses: PaymentItem[];
  debts: DebtItem[];
  /** Texto libre: que gasto podria reducir temporalmente. */
  reducibleExpenses: string;
  /** Texto libre: que es lo que mas le estresa ahora. */
  mainStress: string;
}

/** Un pago ya priorizado, con su recomendacion empatica y su posicion. */
export interface PrioritizedPayment {
  item: PaymentItem;
  rank: number;
  /** Recomendacion redactada con cuidado (educativa, no imperativa). */
  recommendation: string;
}

/** Un dia del plan de 7 (o 30) dias. */
export interface PlanDay {
  day: number;
  title: string;
  actions: string[];
}

/** Resultado completo que consume la pagina /resultado y el PDF. */
export interface FinancialResult {
  riskLevel: RiskLevel;
  availableCash: number;
  daysUntilIncome: number;
  totalUrgentPayments: number;
  totalUnavoidableExpenses: number;
  totalDebts: number;
  /** availableCash - urgentes - inevitables (puede ser negativo). */
  remainingCash: number;
  /** remainingCash / dias hasta el ingreso (nunca negativo). */
  dailyBudget: number;
  prioritizedPayments: PrioritizedPayment[];
  sevenDayPlan: PlanDay[];
  empathyMessage: string;
  warnings: string[];
  /** true si el texto de estres sugiere una posible crisis emocional. */
  crisisDetected: boolean;
}
