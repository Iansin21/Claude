import type { Config } from "tailwindcss";

/**
 * Paleta calida y tranquila (no banco corporativo):
 * - calm:    fondos blanco/gris muy claro
 * - ink:     textos principales (grafito / azul oscuro)
 * - mint:    acentos de confianza
 * - estados de semaforo: stable (verde), caution (ambar), risk (rojo suave)
 */
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        calm: {
          50: "#fbfaf8",
          100: "#f5f3ef",
          200: "#eceae4",
        },
        ink: {
          DEFAULT: "#1f2937",
          soft: "#475569",
          deep: "#0f243f",
        },
        mint: {
          50: "#eefaf4",
          100: "#d4f3e3",
          400: "#34c191",
          500: "#1fae7f",
          600: "#188a66",
        },
        stable: {
          bg: "#e7f7ee",
          text: "#1b7a4f",
          ring: "#34c191",
        },
        caution: {
          bg: "#fef6e3",
          text: "#a9700a",
          ring: "#f0b429",
        },
        risk: {
          bg: "#fdecec",
          text: "#b23b3b",
          ring: "#e8736f",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(16,36,63,0.04), 0 8px 24px rgba(16,36,63,0.06)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
