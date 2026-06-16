import { ListChecks, Calculator, CalendarCheck } from "lucide-react";

const STEPS = [
  {
    icon: ListChecks,
    title: "1. Cuéntanos lo básico",
    text: "Cuánto tienes hoy, cuándo cobras y cuáles son tus pagos y gastos de los próximos 7 días.",
  },
  {
    icon: Calculator,
    title: "2. Recibe tu diagnóstico",
    text: "Un semáforo claro (verde, amarillo o rojo), tu presupuesto diario y qué conviene pagar primero.",
  },
  {
    icon: CalendarCheck,
    title: "3. Sigue tu plan de 7 días",
    text: "Acciones simples para cada día, un mensaje sin juicios y un PDF que puedes descargar.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="border-y border-calm-200 bg-white py-16 sm:py-20">
      <div className="container-app">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-ink-deep">Tan simple como respirar y empezar</h2>
          <p className="mt-3 text-ink-soft">
            No necesitas tener todo resuelto. Solo necesitamos ordenar los próximos 7 días.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.title} className="card">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-mint-100 text-mint-600">
                <step.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink-deep">{step.title}</h3>
              <p className="mt-2 text-sm text-ink-soft">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
