import { HeartHandshake, Lock, Gauge, FileDown } from "lucide-react";

const BENEFITS = [
  {
    icon: HeartHandshake,
    title: "Sin juicios",
    text: "Este plan no te juzga. Te ayuda a decidir qué va primero, con un tono humano y cercano.",
  },
  {
    icon: Lock,
    title: "Privado por diseño",
    text: "No te conectamos a tu banco ni pedimos datos fiscales. Tus números viven en tu navegador.",
  },
  {
    icon: Gauge,
    title: "Claridad en minutos",
    text: "Vamos a separar lo urgente, lo esencial y lo que puede esperar. Tu objetivo es recuperar control.",
  },
  {
    icon: FileDown,
    title: "Te lo llevas contigo",
    text: "Descarga tu plan en PDF y consúltalo cuando lo necesites durante la semana.",
  },
];

export function Benefits() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-app">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-ink-deep">Pensado para cuando el dinero pesa</h2>
          <p className="mt-3 text-ink-soft">
            Tu objetivo esta semana no es ser perfecto: es recuperar control.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b) => (
            <div key={b.title} className="card">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-calm-100 text-mint-600">
                <b.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold text-ink-deep">{b.title}</h3>
              <p className="mt-2 text-sm text-ink-soft">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
