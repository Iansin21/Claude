import type { Metadata } from "next";
import {
  Boxes,
  Zap,
  MessageSquare,
  Snowflake,
  Eye,
  Wallet,
  Store,
  GraduationCap,
  Dumbbell,
  Coffee,
  Building2,
  PartyPopper,
  ShoppingBag,
  Beer,
  User,
} from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import BenefitCard from "@/components/BenefitCard";
import DistributorCalculator from "@/components/DistributorCalculator";
import CTAButton from "@/components/CTAButton";
import WarningNotice from "@/components/WarningNotice";
import Marquee from "@/components/Marquee";
import { distributorTiers, distributorConfig } from "@/data/distributor";
import { calculateScenario } from "@/lib/distributor";
import { formatCurrency } from "@/lib/formatCurrency";
import { buildWhatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Distribuidores",
  description:
    "Vende PowerGoms en tu negocio. Producto de impulso, bajo espacio en anaquel y margen flexible por canal. Calcula tu ganancia potencial.",
};

const sellingPoints = [
  { icon: Boxes, title: "Bajo espacio, alto impacto", description: "Ocupa poco anaquel y llama la atencion en mostrador." },
  { icon: Zap, title: "Ideal para compra de impulso", description: "Producto perfecto para compras rapidas en caja." },
  { icon: MessageSquare, title: "Producto facil de explicar", description: "Energia masticable: se entiende en una frase." },
  { icon: Snowflake, title: "No requiere refrigeracion", description: "Se almacena y exhibe sin cadena de frio." },
  { icon: Eye, title: "Diseno visual llamativo", description: "Estetica energetica que destaca en el punto de venta." },
  { icon: Wallet, title: "Margen flexible por canal", description: "Ajusta tu precio final segun tu tipo de negocio." },
];

const channels = [
  { icon: Dumbbell, label: "Gimnasios" },
  { icon: GraduationCap, label: "Universidades" },
  { icon: Store, label: "Tiendas de suplementos" },
  { icon: Coffee, label: "Cafeterias" },
  { icon: ShoppingBag, label: "Tiendas deportivas" },
  { icon: Building2, label: "Oficinas" },
  { icon: PartyPopper, label: "Eventos" },
  { icon: Boxes, label: "Vending" },
  { icon: Beer, label: "Bares y antros" },
  { icon: User, label: "Vendedores independientes" },
];

export default function DistribuidoresPage() {
  return (
    <>
      {/* Hero comercial */}
      <section className="relative overflow-hidden bg-power-blue py-20 text-white sm:py-28">
        <div className="absolute inset-0 grid-pattern opacity-40" aria-hidden="true" />
        <div
          className="absolute -right-20 top-10 h-96 w-96 rounded-full bg-power-orange/30 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-power-orange/40 bg-power-orange/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-power-yellow">
            <Zap className="h-4 w-4" fill="currentColor" /> Oportunidad comercial
          </span>
          <h1 className="display-heading mt-5 max-w-3xl text-5xl sm:text-7xl">
            Vende energia en formato de impulso
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            PowerGoms es facil de exhibir, facil de explicar y perfecto para
            compras rapidas de impulso. Convierte cada mostrador en un punto de
            energia.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CTAButton
              href={buildWhatsappUrl(
                "Hola PowerGoms! Quiero vender PowerGoms en mi negocio.",
              )}
              external
              size="lg"
            >
              Quiero vender PowerGoms
            </CTAButton>
            <CTAButton
              href={buildWhatsappUrl(
                "Hola PowerGoms! Me gustaria solicitar la lista de precios para distribuidores.",
              )}
              external
              variant="ghost"
              size="lg"
            >
              Solicitar lista de precios
            </CTAButton>
          </div>
        </div>
      </section>

      <Marquee items={["BAJO ESPACIO, ALTO IMPACTO", "COMPRA DE IMPULSO", "MARGEN FLEXIBLE", "ALTA RECOMPRA POTENCIAL"]} />

      {/* Por que vender PowerGoms */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionTitle
          eyebrow="Por que vender PowerGoms"
          title="Bajo espacio, alto impacto"
          description="Un producto novedoso, diferente a las bebidas energeticas tradicionales, con publico amplio: estudiantes, gym, oficina, creativos, gamers y eventos."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sellingPoints.map((point) => (
            <BenefitCard key={point.title} {...point} />
          ))}
        </div>
      </section>

      {/* Canales */}
      <section className="bg-smoke py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle
            eyebrow="Oportunidades"
            title="Canales donde PowerGoms vende muy bien"
          />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {channels.map((channel) => (
              <div
                key={channel.label}
                className="flex flex-col items-center gap-3 rounded-2xl border border-coal/10 bg-white p-5 text-center transition-all hover:-translate-y-1 hover:shadow-glow"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-spark-gradient text-ink">
                  <channel.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-ink">
                  {channel.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Asi puedes ganar + calculadora */}
      <section className="bg-ink py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle
            light
            eyebrow="Asi puedes ganar"
            title="Modelo de ganancia potencial"
            description="Selecciona cuantas unidades podrias vender al mes y visualiza una estimacion de tus ventas, inversion y ganancia. Los resultados son aproximados y pueden variar segun precio final, canal, zona y acuerdo comercial."
          />
          <div className="mx-auto mt-12 max-w-5xl">
            <DistributorCalculator />
          </div>
        </div>
      </section>

      {/* Tabla de niveles */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionTitle
          eyebrow="Niveles sugeridos"
          title="De prueba comercial a expansion"
          description="Estimaciones conservadoras calculadas con el precio de venta sugerido. No son una promesa de ganancia garantizada."
        />
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse overflow-hidden rounded-2xl text-left">
            <thead>
              <tr className="bg-ink text-white">
                <th className="px-5 py-4 text-sm font-bold uppercase tracking-wide">Nivel</th>
                <th className="px-5 py-4 text-sm font-bold uppercase tracking-wide">Unidades</th>
                <th className="px-5 py-4 text-sm font-bold uppercase tracking-wide">Inversion aprox.</th>
                <th className="px-5 py-4 text-sm font-bold uppercase tracking-wide">Ganancia estimada</th>
                <th className="px-5 py-4 text-sm font-bold uppercase tracking-wide">Recomendacion</th>
              </tr>
            </thead>
            <tbody>
              {distributorTiers.map((tier, index) => {
                const scenario = calculateScenario(
                  tier.units,
                  distributorConfig.defaultSellPrice,
                );
                return (
                  <tr
                    key={tier.units}
                    className={index % 2 === 0 ? "bg-white" : "bg-smoke"}
                  >
                    <td className="px-5 py-4 font-bold text-ink">{tier.label}</td>
                    <td className="px-5 py-4 text-coal/80">{tier.units}</td>
                    <td className="px-5 py-4 text-coal/80">
                      {formatCurrency(scenario.investment)}
                    </td>
                    <td className="px-5 py-4 font-bold text-power-orange">
                      {formatCurrency(scenario.monthlyProfit)}
                    </td>
                    <td className="px-5 py-4 text-sm text-coal/70">
                      {tier.recommendation}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-coal/50">
          Estimacion potencial basada en compra a{" "}
          {formatCurrency(distributorConfig.buyPrice)} y venta a{" "}
          {formatCurrency(distributorConfig.defaultSellPrice)} por unidad.
          Depende del canal, volumen, precio final y condiciones comerciales.
        </p>
      </section>

      {/* CTA final */}
      <section className="bg-energy-gradient py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="display-heading text-4xl text-white sm:text-5xl">
            Convierte cada mostrador en un punto de energia
          </h2>
          <p className="mt-4 text-lg text-white/85">
            Habla con nosotros y arma tu primer pedido de distribuidor.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CTAButton
              href={buildWhatsappUrl(
                "Hola PowerGoms! Quiero hablar sobre distribucion.",
              )}
              external
              variant="whatsapp"
              size="lg"
            >
              Hablar por WhatsApp
            </CTAButton>
            <CTAButton href="/contacto" variant="ghost" size="lg">
              Dejar mis datos
            </CTAButton>
          </div>
          <div className="mx-auto mt-10 max-w-2xl text-left">
            <WarningNotice />
          </div>
        </div>
      </section>
    </>
  );
}
