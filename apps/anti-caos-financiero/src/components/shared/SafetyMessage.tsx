import { LifeBuoy } from "lucide-react";
import { CRISIS_SAFETY_MESSAGE } from "@/lib/constants";

/**
 * Mensaje de seguridad que se muestra cuando se detectan senales de posible
 * crisis emocional. No intenta resolver la crisis: deriva a ayuda real.
 */
export function SafetyMessage() {
  return (
    <div
      role="alert"
      className="flex gap-3 rounded-xl2 border border-risk-ring/40 bg-risk-bg p-5 text-risk-text"
    >
      <LifeBuoy className="mt-0.5 h-6 w-6 shrink-0" aria-hidden />
      <div>
        <p className="font-semibold">Antes de seguir, queremos cuidarte</p>
        <p className="mt-1 text-sm leading-relaxed">{CRISIS_SAFETY_MESSAGE}</p>
      </div>
    </div>
  );
}
