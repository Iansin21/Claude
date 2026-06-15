import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export function PremiumCTA() {
  return (
    <div className="rounded-xl2 bg-ink-deep p-6 text-white sm:p-8">
      <div className="flex items-center gap-2 text-mint-400">
        <Sparkles className="h-5 w-5" />
        <span className="text-sm font-semibold uppercase tracking-wide">Plan premium</span>
      </div>
      <h3 className="mt-3 text-2xl font-bold">¿Quieres pasar de la semana al mes?</h3>
      <p className="mt-2 max-w-xl text-white/80">
        Con un pago único desbloqueas un plan extendido de 30 días, un PDF más detallado,
        checklist de deudas, una tabla mensual simple y una guía para reducir gastos.
      </p>
      <Link
        href="/premium"
        className="mt-5 inline-flex items-center gap-2 rounded-xl2 bg-mint-500 px-6 py-3 font-semibold text-white transition hover:bg-mint-600"
      >
        Ver opciones premium <ArrowRight className="h-5 w-5" />
      </Link>
    </div>
  );
}
