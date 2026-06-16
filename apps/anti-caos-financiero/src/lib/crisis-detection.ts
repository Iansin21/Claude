// =========================================================================
//  Deteccion (heuristica) de posible crisis emocional en texto libre.
//  Objetivo: NO resolver crisis con IA, sino detectar senales para mostrar
//  un mensaje de seguridad y derivar a ayuda profesional/emergencias.
//  Esto es intencionalmente sensible (preferimos falsos positivos).
// =========================================================================

/** Frases/palabras que sugieren crisis grave, autolesion o desesperacion extrema. */
const CRISIS_PATTERNS: RegExp[] = [
  /\bsuicid/i,
  /\bme quiero morir\b/i,
  /\bquiero morir\b/i,
  /\bya no quiero vivir\b/i,
  /\bno quiero vivir\b/i,
  /\bno quiero seguir\b/i,
  /\bquitarme la vida\b/i,
  /\bacabar con (todo|mi vida)\b/i,
  /\bterminar con (todo|mi vida)\b/i,
  /\bya no puedo (mas|seguir|vivir)\b/i,
  /\bme quiero (matar|lastimar|hacer dano)\b/i,
  /\bmatarme\b/i,
  /\blastimarme\b/i,
  /\bhacerme dano\b/i,
  /\bautolesion/i,
  /\bdesaparecer para siempre\b/i,
  /\bno vale la pena vivir\b/i,
  /\bmejor (no estar|no existir|muerto)\b/i,
];

/** Rango de marcas diacriticas combinantes (acentos) en Unicode. */
const COMBINING_MARKS = /[̀-ͯ]/g;

/**
 * Devuelve true si el texto contiene senales de posible crisis emocional.
 * Normaliza acentos para ser robusto ante "mas"/"más", "dano"/"daño", etc.
 */
export function detectCrisis(text: string | undefined | null): boolean {
  if (!text) return false;
  const normalized = text
    .normalize("NFD")
    .replace(COMBINING_MARKS, "")
    .replace(/ñ/gi, "n");
  return CRISIS_PATTERNS.some((pattern) => pattern.test(normalized));
}
