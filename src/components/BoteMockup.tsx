import { Zap } from "lucide-react";

interface BoteMockupProps {
  /** Texto grande del bote, ej. "x5". */
  label?: string;
  className?: string;
  /** Tema de color del cuerpo del bote. */
  tone?: "orange" | "blue" | "purple";
}

const tones = {
  orange: "from-power-orange to-[#c24f00]",
  blue: "from-power-blue to-[#0a1a6b]",
  purple: "from-power-purple to-[#6b0469]",
};

/**
 * Mockup del bote PowerGoms hecho 100% con CSS.
 * Sirve como placeholder mientras se agregan imagenes reales en /public/images.
 */
export default function BoteMockup({
  label,
  className = "",
  tone = "orange",
}: BoteMockupProps) {
  return (
    <div
      className={`relative flex aspect-[3/4] w-full items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {/* Resplandor de fondo */}
      <div className="absolute inset-0 rounded-full bg-power-orange/25 blur-3xl" />

      {/* Cuerpo del bote */}
      <div className="relative flex h-[82%] w-[56%] flex-col overflow-hidden rounded-[2rem] border border-white/20 shadow-card">
        {/* Tapa */}
        <div className="h-[14%] w-full bg-coal" />
        {/* Etiqueta */}
        <div
          className={`relative flex flex-1 flex-col items-center justify-center bg-gradient-to-b ${tones[tone]} px-2 text-center`}
        >
          <div className="absolute right-3 top-3 h-8 w-8 rounded-full bg-power-yellow/90" />
          <Zap
            className="h-9 w-9 text-power-yellow"
            fill="currentColor"
            aria-hidden="true"
          />
          <span className="mt-2 font-display text-xl uppercase leading-none tracking-tight text-white">
            Power
            <br />
            Goms
          </span>
          {label && (
            <span className="mt-1 font-display text-3xl text-power-yellow">
              {label}
            </span>
          )}
          <span className="mt-2 rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            50 g
          </span>
          {/* Brillo glossy */}
          <div className="pointer-events-none absolute inset-y-0 left-2 w-3 rounded-full bg-white/25 blur-sm" />
        </div>
      </div>
    </div>
  );
}
