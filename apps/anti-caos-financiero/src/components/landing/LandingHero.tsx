import Link from "next/link";
import { ArrowRight, Wind } from "lucide-react";

export function LandingHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-app grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-mint-100 px-3 py-1 text-sm font-medium text-mint-600">
            <Wind className="h-4 w-4" /> Respira. Vamos a ordenar esto.
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-ink-deep sm:text-5xl">
            Primeros auxilios para tu dinero, sin entrar en pánico
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-soft">
            Dime cuánto tienes, qué debes y cuándo cobras. Te doy un plan claro
            para sobrevivir esta semana: qué pagar primero y cuánto puedes gastar
            cada día hasta tu próximo ingreso.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/crear-plan" className="btn-primary">
              Crear mi plan de 7 días <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="#como-funciona" className="btn-secondary">
              Ver cómo funciona
            </Link>
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Sin registro. Sin conexión bancaria. Listo en menos de 5 minutos.
          </p>
        </div>

        <div className="relative">
          <div className="card mx-auto max-w-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-ink-soft">Tu semana</p>
              <span className="rounded-full bg-stable-bg px-3 py-1 text-xs font-semibold text-stable-text">
                Manejable
              </span>
            </div>
            <p className="mt-4 text-sm text-ink-soft">Puedes gastar hoy</p>
            <p className="text-3xl font-bold text-ink-deep">$180.00 <span className="text-base font-normal text-ink-soft">/ día</span></p>
            <div className="mt-5 space-y-3">
              {[
                { name: "Renta", tag: "Primero", color: "bg-risk-bg text-risk-text" },
                { name: "Despensa", tag: "Esencial", color: "bg-caution-bg text-caution-text" },
                { name: "Streaming", tag: "Puede esperar", color: "bg-calm-100 text-ink-soft" },
              ].map((row) => (
                <div key={row.name} className="flex items-center justify-between rounded-xl border border-calm-200 px-4 py-2.5">
                  <span className="text-sm font-medium text-ink">{row.name}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${row.color}`}>{row.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
