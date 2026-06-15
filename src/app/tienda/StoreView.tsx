"use client";

import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { products } from "@/data/products";
import type { ProductCategory } from "@/types/product";
import ProductCarousel from "@/components/ProductCarousel";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/SectionTitle";
import FAQAccordion from "@/components/FAQAccordion";
import WarningNotice from "@/components/WarningNotice";
import Marquee from "@/components/Marquee";
import { useCart } from "@/context/CartContext";

type Tab = "todos" | ProductCategory;

const tabs: { id: Tab; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "individual", label: "Individual" },
  { id: "pack", label: "Packs" },
];

const buyFaqs = [
  {
    question: "Como finalizo mi compra?",
    answer:
      "Agrega productos al carrito y pulsa Finalizar por WhatsApp. Se abrira un chat con el resumen de tu pedido listo para enviar.",
  },
  {
    question: "Hacen envios?",
    answer:
      "Coordinamos envios y entregas por WhatsApp segun tu ubicacion. Pregunta por las opciones disponibles para tu ciudad.",
  },
  {
    question: "Que metodos de pago aceptan?",
    answer:
      "Acordamos el pago directamente por WhatsApp. Puedes preguntar por transferencia, efectivo u otras opciones disponibles.",
  },
  {
    question: "Puedo comprar para revender?",
    answer:
      "Si. Revisa la pagina de Distribuidores para ver precios por volumen y la calculadora de ganancia potencial.",
  },
];

export default function StoreView() {
  const [activeTab, setActiveTab] = useState<Tab>("todos");
  const { count, openCart } = useCart();

  const filtered =
    activeTab === "todos"
      ? products
      : products.filter((p) => p.category === activeTab);

  return (
    <>
      {/* Encabezado tienda */}
      <section className="bg-ink py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-power-orange">
            Tienda PowerGoms
          </span>
          <h1 className="display-heading mt-3 text-5xl sm:text-6xl">
            Activa tu ritmo
          </h1>
          <p className="mt-4 max-w-xl text-white/70">
            Energia portatil con cafeina microencapsulada. Elige tu formato,
            agrega al carrito y finaliza tu pedido por WhatsApp.
          </p>
        </div>
      </section>

      <Marquee />

      {/* Carrusel principal */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionTitle
          align="left"
          eyebrow="Destacados"
          title="Los favoritos del mostrador"
        />
        <div className="mt-10">
          <ProductCarousel products={products} />
        </div>
      </section>

      {/* Catalogo con tabs */}
      <section className="bg-smoke py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <SectionTitle align="left" eyebrow="Catalogo" title="Todos los productos" />
            <button
              type="button"
              onClick={openCart}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
            >
              <ShoppingCart className="h-4 w-4" /> Ver carrito ({count})
            </button>
          </div>

          <div
            className="mt-8 inline-flex rounded-full border border-coal/10 bg-white p-1"
            role="tablist"
            aria-label="Filtrar productos"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "bg-power-orange text-white"
                    : "text-coal/70 hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ de compra */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionTitle eyebrow="Compra sin dudas" title="Preguntas de compra" />
        <div className="mt-10">
          <FAQAccordion faqs={buyFaqs} />
        </div>
        <div className="mx-auto mt-10 max-w-4xl">
          <WarningNotice />
        </div>
      </section>
    </>
  );
}
