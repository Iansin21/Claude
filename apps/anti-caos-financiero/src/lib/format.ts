import { CURRENCY, LOCALE } from "./constants";

/** Formatea un numero como moneda MXN, p. ej. "$1,250.00". */
export function formatCurrency(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency: CURRENCY,
    maximumFractionDigits: 2,
  }).format(safe);
}

/** Formatea una fecha ISO "YYYY-MM-DD" en formato legible en espanol. */
export function formatDate(iso?: string): string {
  if (!iso) return "Sin fecha";
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "Sin fecha";
  return new Intl.DateTimeFormat(LOCALE, {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

/** Fecha de hoy en ISO "YYYY-MM-DD" (zona local). */
export function todayIso(): string {
  const now = new Date();
  const tzOffset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - tzOffset).toISOString().slice(0, 10);
}
