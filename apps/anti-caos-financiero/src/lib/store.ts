import type { FinancialInput, FinancialResult } from "@/types/financial";

// =========================================================================
//  Almacenamiento TEMPORAL en el navegador (sessionStorage).
//  - No persiste entre sesiones ni se envia a ningun servidor por defecto.
//  - Se usa solo para llevar los datos del formulario a /resultado.
//  - clearAll() permite "borrar/reiniciar" todo con un boton.
// =========================================================================

const INPUT_KEY = "acf:input";
const RESULT_KEY = "acf:result";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function saveInput(input: FinancialInput): void {
  if (!isBrowser()) return;
  sessionStorage.setItem(INPUT_KEY, JSON.stringify(input));
}

export function loadInput(): FinancialInput | null {
  if (!isBrowser()) return null;
  const raw = sessionStorage.getItem(INPUT_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as FinancialInput;
  } catch {
    return null;
  }
}

export function saveResult(result: FinancialResult): void {
  if (!isBrowser()) return;
  sessionStorage.setItem(RESULT_KEY, JSON.stringify(result));
}

export function loadResult(): FinancialResult | null {
  if (!isBrowser()) return null;
  const raw = sessionStorage.getItem(RESULT_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as FinancialResult;
  } catch {
    return null;
  }
}

/** Borra todos los datos guardados en esta sesion. */
export function clearAll(): void {
  if (!isBrowser()) return;
  sessionStorage.removeItem(INPUT_KEY);
  sessionStorage.removeItem(RESULT_KEY);
}
