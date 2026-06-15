import {
  Battery,
  Droplets,
  Backpack,
  Snowflake,
  Package,
  Sparkles,
  GraduationCap,
  Briefcase,
  Dumbbell,
  Palette,
  Gamepad2,
  PartyPopper,
  Plane,
  Moon,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import SectionTitle from "@/components/SectionTitle";
import BenefitCard from "@/components/BenefitCard";
import ProductCarousel from "@/components/ProductCarousel";
import FlavorPills from "@/components/FlavorPills";
import WarningNotice from "@/components/WarningNotice";
import Marquee from "@/components/Marquee";
import CTAButton from "@/components/CTAButton";
import FAQAccordion from "@/components/FAQAccordion";
import { products } from "@/data/products";
import { faqs } from "@/data/faqs";

const benefits = [
  { icon: Battery, title: "Energia portatil", description: "El boost que cabe en tu mochila, sin cargar latas." },
  { icon: Droplets, title: "Sin derrames", description: "Abres, masticas y sigues. Cero desorden." },
  { icon: Backpack, title: "Facil de llevar", description: "Formato compacto para cualquier momento del dia." },
  { icon: Snowflake, title: "No requiere refrigeracion", description: "Listo para acompanarte donde sea." },
  { icon: Package, title: "Formato practico de 50 g", description: "Aprox. 22 gomitas por bote con mix frutal." },
  { icon: Sparkles, title: "Mix de sabores frutales", description: "Uva, pina, fresa y limon en cada bote." },
];

const moments = [
  { icon: GraduationCap, label: "Estudio" },
  { icon: Briefcase, label: "Trabajo" },
  { icon: Dumbbell, label: "Gym" },
  { icon: Palette, label: "Creatividad" },
  { icon: Gamepad2, label: "Gaming" },
  { icon: PartyPopper, label: "Eventos" },
  { icon: Plane, label: "Viajes" },
  { icon: Moon, label: "Vida nocturna" },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Marquee />

      {/* Que es PowerGoms */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionTitle
              align="left"
              eyebrow="Que es PowerGoms"
              title="Energia que se mastica"
            />
            <p className="mt-5 text-lg text-coal/75">
              PowerGoms son gomitas energeticas masticables con cafeina
              microencapsulada, creadas para personas que viven en movimiento.
              Una alternativa practica al cafe o a las bebidas energeticas
              tradicionales, en un formato compacto, facil de llevar y listo
              para acompanarte en la escuela, el trabajo, el gym o tus dias mas
              pesados.
            </p>
            <FlavorPills className="mt-6" />
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton href="/tienda">Comprar ahora</CTAButton>
              <CTAButton href="/distribuidores" variant="secondary">
                Ser distribuidor
              </CTAButton>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "134 mg", label: "Cafeina microencapsulada por empaque de 50 g" },
              { value: "50 g", label: "Formato compacto por bote" },
              { value: "~22", label: "Gomitas por bote" },
              { value: "4", label: "Sabores frutales en el mix" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="energy-border rounded-3xl p-6 text-white"
              >
                <p className="font-display text-4xl text-power-orange">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-white/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Por que masticar tu energia / Beneficios */}
      <section className="bg-smoke py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle
            eyebrow="Por que masticar tu energia"
            title="Beneficios PowerGoms"
            description="Energia diseniada para el ritmo real del dia: estudiantes, profesionistas, creativos, deportistas y personas con rutinas demandantes."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <BenefitCard key={benefit.title} {...benefit} />
            ))}
          </div>
        </div>
      </section>

      {/* Hecho para el ritmo real del dia */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionTitle
          eyebrow="Hecho para el ritmo real del dia"
          title="Activa tu ritmo"
          description="PowerGoms te acompana en cada momento, desde el primer pendiente hasta la ultima jugada."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {moments.map((moment) => (
            <div
              key={moment.label}
              className="flex flex-col items-center gap-3 rounded-3xl border border-coal/10 bg-white p-6 text-center transition-all hover:-translate-y-1 hover:shadow-glow"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-spark-gradient text-ink">
                <moment.icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <span className="font-bold text-ink">{moment.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* No es una bebida (Feel the Power) */}
      <section className="relative overflow-hidden bg-ink py-20 text-white">
        <div className="absolute inset-0 grid-pattern opacity-50" aria-hidden="true" />
        <div
          className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-power-purple/30 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-power-orange">
            Feel the Power
          </span>
          <h2 className="display-heading mt-4 text-4xl sm:text-6xl">
            No es una bebida. No es una vitamina.
            <br />
            Es energia masticable.
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "No hay latas grandes",
              "No hay derrames",
              "No ocupa refrigerador",
              "Solo abres, masticas y sigues",
            ].map((point) => (
              <div
                key={point}
                className="energy-border rounded-2xl p-6 text-left text-sm font-semibold"
              >
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Carrusel de venta */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionTitle
          eyebrow="Tienda"
          title="Elige tu PowerGoms"
          description="Tres formatos para probar, llevar la semana o compartir y revender."
        />
        <div className="mt-12">
          <ProductCarousel products={products} />
        </div>
        <div className="mt-10 text-center">
          <CTAButton href="/tienda" size="lg">
            Ver toda la tienda
          </CTAButton>
        </div>
      </section>

      {/* Advertencia responsable */}
      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
        <WarningNotice />
      </section>

      {/* FAQ */}
      <section className="bg-smoke py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle
            eyebrow="Preguntas frecuentes"
            title="Lo esencial de PowerGoms"
          />
          <div className="mt-12">
            <FAQAccordion faqs={faqs.slice(0, 6)} />
          </div>
          <div className="mt-8 text-center">
            <CTAButton href="/faq" variant="secondary">
              Ver todas las preguntas
            </CTAButton>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-energy-gradient py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="display-heading text-4xl text-white sm:text-6xl">
            No cargues una lata. Carga PowerGoms.
          </h2>
          <p className="mt-4 text-lg text-white/85">
            Energia compacta para dias intensos. Activa tu ritmo hoy.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CTAButton href="/tienda" variant="ghost" size="lg">
              Comprar ahora
            </CTAButton>
            <CTAButton href="/distribuidores" variant="ghost" size="lg">
              Quiero distribuir
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
