"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import CTAButton from "./CTAButton";
import ImagePlaceholder from "./ImagePlaceholder";

const tags = ["134 mg cafeina", "50 g", "Mix frutal", "Portable energy"];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 grid-pattern opacity-60" aria-hidden="true" />
      <div
        className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-power-orange/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-power-blue/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-power-orange/40 bg-power-orange/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-power-orange"
          >
            <Zap className="h-4 w-4" fill="currentColor" /> Portable Energy
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="display-heading mt-5 text-5xl sm:text-6xl md:text-7xl"
          >
            La energia no se{" "}
            <span className="bg-spark-gradient bg-clip-text text-transparent">
              toma
            </span>
            , se{" "}
            <span className="bg-spark-gradient bg-clip-text text-transparent">
              mastica
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-5 max-w-xl text-lg text-white/75"
          >
            PowerGoms transforma la cafeina en una experiencia practica,
            portatil y divertida. Gomitas energeticas masticables con cafeina
            microencapsulada, disenadas para moverte al ritmo de tu dia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <CTAButton href="/tienda" size="lg">
              Comprar ahora
            </CTAButton>
            <CTAButton href="/distribuidores" variant="ghost" size="lg">
              Quiero distribuir
            </CTAButton>
          </motion.div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/70 backdrop-blur"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative mx-auto w-64 sm:w-80"
          >
            <div className="animate-float-slow">
              <ImagePlaceholder ratio="3/4" />
            </div>

            {/* Elementos flotantes decorativos */}
            <motion.div
              className="absolute -left-6 top-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-power-yellow text-ink shadow-glow"
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              aria-hidden="true"
            >
              <Zap className="h-6 w-6" fill="currentColor" />
            </motion.div>
            <motion.div
              className="absolute -right-4 bottom-16 h-10 w-10 rounded-full bg-power-purple shadow-glow"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              aria-hidden="true"
            />
            <motion.div
              className="absolute right-8 top-0 h-7 w-7 rounded-full bg-power-green"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
