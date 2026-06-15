import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta oficial PowerGoms (ver src/data/siteConfig.ts para referencia comercial)
        power: {
          orange: "#f36700",
          blue: "#10299c",
          yellow: "#F3BB2B",
          red: "#D12329",
          purple: "#B207B1",
          green: "#6FD33E",
        },
        cream: "#fff7ef",
        ink: "#080808",
        coal: "#171717",
        smoke: "#f4f4f4",
      },
      fontFamily: {
        display: ["var(--font-display)", "Anton", "Impact", "sans-serif"],
        sans: ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(243, 103, 0, 0.55)",
        "glow-blue": "0 0 40px -8px rgba(16, 41, 156, 0.6)",
        card: "0 18px 50px -20px rgba(0, 0, 0, 0.55)",
      },
      backgroundImage: {
        "energy-gradient":
          "linear-gradient(120deg, #f36700 0%, #B207B1 50%, #10299c 100%)",
        "spark-gradient": "linear-gradient(135deg, #f36700 0%, #F3BB2B 100%)",
      },
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(6deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
      },
      animation: {
        "float-slow": "float-slow 6s ease-in-out infinite",
        marquee: "marquee 22s linear infinite",
        "pulse-glow": "pulse-glow 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
