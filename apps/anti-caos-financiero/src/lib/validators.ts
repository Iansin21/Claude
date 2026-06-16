import { z } from "zod";
import { STRESS_MAX_LENGTH, TEXT_MAX_LENGTH } from "./constants";
import { todayIso } from "./format";

// Caracteres de control ASCII (0x00-0x1F y 0x7F) que no deben quedar en el
// en el texto guardado/mostrado. Se construye con escapes para no incrustar
// bytes de control en el codigo fuente.
// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\x00-\x1F\x7F]/g;

/** Quita caracteres de control y recorta espacios (sanitizacion basica). */
export function sanitizeText(value: string): string {
  return value.replace(CONTROL_CHARS, "").trim();
}

const money = z
  .number({ invalid_type_error: "Ingresa un monto valido" })
  .nonnegative("El monto no puede ser negativo")
  .max(99_999_999, "El monto es demasiado grande");

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Selecciona una fecha valida")
  .refine((v) => !Number.isNaN(new Date(`${v}T00:00:00`).getTime()), "Fecha invalida");

const shortText = z
  .string()
  .max(TEXT_MAX_LENGTH, `Maximo ${TEXT_MAX_LENGTH} caracteres`)
  .transform(sanitizeText);

export const paymentCategorySchema = z.enum([
  "vivienda",
  "alimentacion",
  "transporte",
  "servicios",
  "salud",
  "deuda",
  "educacion",
  "suscripcion",
  "otro",
]);

export const paymentItemSchema = z.object({
  id: z.string(),
  name: shortText.pipe(z.string().min(1, "Escribe un nombre")),
  amount: money,
  dueDate: isoDate.optional().or(z.literal("")),
  category: paymentCategorySchema,
  urgencyLevel: z.enum(["alta", "media", "baja"]),
  isEssential: z.boolean(),
  hasPenalty: z.boolean(),
});

export const debtItemSchema = z.object({
  id: z.string(),
  name: shortText.pipe(z.string().min(1, "Escribe un nombre")),
  amount: money,
  minimumPayment: money.optional(),
  dueDate: isoDate.optional().or(z.literal("")),
  stressLevel: z.enum(["alto", "medio", "bajo"]),
});

export const financialInputSchema = z
  .object({
    availableCash: money,
    nextIncomeDate: isoDate,
    nextIncomeAmount: money,
    urgentPayments: z.array(paymentItemSchema).max(30),
    unavoidableExpenses: z.array(paymentItemSchema).max(30),
    debts: z.array(debtItemSchema).max(30),
    /** Confirmacion explicita de "no tengo gastos inevitables". */
    noUnavoidableExpenses: z.boolean().default(false),
    reducibleExpenses: z
      .string()
      .max(TEXT_MAX_LENGTH, `Maximo ${TEXT_MAX_LENGTH} caracteres`)
      .transform(sanitizeText)
      .default(""),
    mainStress: z
      .string()
      .max(STRESS_MAX_LENGTH, `Maximo ${STRESS_MAX_LENGTH} caracteres`)
      .transform(sanitizeText)
      .default(""),
  })
  // El usuario debe agregar al menos un gasto inevitable O confirmar que no tiene.
  .refine(
    (data) => data.unavoidableExpenses.length > 0 || data.noUnavoidableExpenses,
    {
      message: "Agrega al menos un gasto inevitable o confirma que no tienes.",
      path: ["unavoidableExpenses"],
    },
  )
  // La fecha del proximo ingreso no deberia ser anterior a hoy.
  .refine((data) => data.nextIncomeDate >= todayIso(), {
    message: "La fecha de tu proximo ingreso no puede ser en el pasado.",
    path: ["nextIncomeDate"],
  });

export type FinancialFormValues = z.input<typeof financialInputSchema>;
export type FinancialFormParsed = z.output<typeof financialInputSchema>;

/** Esquema de lead opcional (solo datos minimos de contacto). */
export const leadSchema = z.object({
  name: shortText.pipe(z.string().min(1, "Escribe tu nombre")),
  email: z.string().email("Correo invalido").optional().or(z.literal("")),
  phone: z
    .string()
    .regex(/^[0-9+\s-]{8,16}$/, "Telefono invalido")
    .optional()
    .or(z.literal("")),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Necesitamos tu consentimiento para guardar el contacto." }),
  }),
});

export type LeadValues = z.infer<typeof leadSchema>;
