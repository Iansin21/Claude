import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LandingHero } from "@/components/landing/LandingHero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Benefits } from "@/components/landing/Benefits";
import { PricingCards } from "@/components/landing/PricingCards";
import { FAQ } from "@/components/landing/FAQ";
import { DisclaimerBox } from "@/components/shared/DisclaimerBox";

export default function HomePage() {
  return (
    <>
      <LandingHero />
      <HowItWorks />
      <Benefits />

      {/* Precios */}
      <section id="precios" className="border-t border-calm-200 bg-calm-100 py-16 sm:py-20">
        <div className="container-app">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-ink-deep">Empieza gratis, mejora si lo necesitas</h2>
            <p className="mt-3 text-ink-soft">
              El plan de 7 días es gratis. La versión premium es un pago único, sin suscripciones.
            </p>
          </div>
          <div className="mt-12">
            <PricingCards />
          </div>
        </div>
      </section>

      <FAQ />

      {/* CTA final */}
      <section className="py-16 sm:py-24">
        <div className="container-app">
          <div className="rounded-xl2 bg-ink-deep px-6 py-12 text-center text-white sm:px-12">
            <h2 className="text-3xl font-bold">No necesitas tener todo resuelto</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/80">
              Solo necesitamos ordenar los próximos 7 días. Respira, y vamos paso a paso.
            </p>
            <Link
              href="/crear-plan"
              className="mt-7 inline-flex items-center gap-2 rounded-xl2 bg-mint-500 px-7 py-3.5 font-semibold text-white transition hover:bg-mint-600"
            >
              Crear mi plan de 7 días <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <div className="mx-auto mt-8 max-w-3xl">
            <DisclaimerBox variant="long" />
          </div>
        </div>
      </section>
    </>
  );
}
