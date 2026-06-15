import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import FAQAccordion from "@/components/FAQAccordion";
import WarningNotice from "@/components/WarningNotice";
import CTAButton from "@/components/CTAButton";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description:
    "Resolvemos tus dudas sobre PowerGoms: cafeina, sabores, consumo, distribucion y mas.",
};

export default function FAQPage() {
  return (
    <>
      <section className="bg-ink py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-power-orange">
            FAQ
          </span>
          <h1 className="display-heading mt-3 text-5xl sm:text-6xl">
            Preguntas frecuentes
          </h1>
          <p className="mt-4 max-w-xl text-white/70">
            Todo lo que necesitas saber sobre PowerGoms antes de activar tu
            ritmo.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <FAQAccordion faqs={faqs} />

        <div className="mx-auto mt-12 max-w-3xl">
          <WarningNotice />
        </div>

        <div className="mt-12 text-center">
          <SectionTitle
            title="Aun tienes dudas?"
            description="Escribenos y con gusto te ayudamos."
          />
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <CTAButton href="/contacto">Contactanos</CTAButton>
            <CTAButton href="/tienda" variant="secondary">
              Ir a la tienda
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
