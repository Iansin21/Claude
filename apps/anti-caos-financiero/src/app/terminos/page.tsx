import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos de uso · Plan Anti-Caos Financiero",
};

export default function TerminosPage() {
  return (
    <div className="container-app max-w-2xl py-12 sm:py-16">
      <h1 className="text-3xl font-bold text-ink-deep">Términos de uso</h1>
      <p className="mt-2 text-sm text-ink-soft">Última actualización: {new Date().getFullYear()}</p>

      <div className="mt-8 space-y-6 text-ink-soft">
        <section>
          <h2 className="text-lg font-semibold text-ink-deep">Qué es esta herramienta</h2>
          <p className="mt-2">
            El Plan Anti-Caos Financiero de 7 Días es una herramienta educativa que te ayuda a
            organizar información sobre tu dinero y a generar sugerencias para priorizar pagos y
            distribuir un presupuesto diario hasta tu próximo ingreso.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-ink-deep">Lo que no es</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>No es asesoría financiera profesional ni recomendación de inversión.</li>
            <li>No es asesoría legal ni contable.</li>
            <li>No es terapia ni un servicio de salud mental.</li>
            <li>No es un diagnóstico psicológico ni médico.</li>
            <li>No sustituye la ayuda de un profesional calificado.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-ink-deep">Tu responsabilidad</h2>
          <p className="mt-2">
            Las sugerencias son generales y educativas. Tú eres responsable de las decisiones que
            tomes con tu dinero. Antes de actuar sobre temas importantes, considera consultar a una
            persona profesional de confianza.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-ink-deep">Situaciones de emergencia</h2>
          <p className="mt-2">
            Esta herramienta no está diseñada para atender emergencias económicas graves ni crisis
            emocionales. Si estás en una situación de emergencia o crisis, busca ayuda profesional o
            contacta los servicios de emergencia de tu localidad.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-ink-deep">Pagos</h2>
          <p className="mt-2">
            La versión premium es un pago único opcional por contenido adicional. No hay
            suscripciones ni cargos recurrentes. Los pagos se procesan a través de proveedores
            externos cuando la función está activa.
          </p>
        </section>
      </div>
    </div>
  );
}
